// server/index.js
import crypto from 'crypto';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import { sendEnquiryNotification, isEmailConfigured } from './mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const app = express();
const PORT = parseInt(process.env.PORT || '5000', 10);
const isProduction = process.env.NODE_ENV === 'production';

// Trust first proxy (needed on Render, Railway, Vercel, Nginx, etc. for accurate rate-limit IPs)
if (isProduction) {
  app.set('trust proxy', 1);
}

// Security headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.disable('x-powered-by');

// Strict CORS configuration driven by environment variables
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / curl / server-to-server health checks (no Origin header)
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/$/, '');
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key'],
    maxAge: 600,
  })
);

// Limit JSON request payload size to prevent abuse/DoS
app.use(express.json({ limit: '16kb' }));

// Global rate limiter for API routes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Please try again later.' },
});
app.use('/api', apiLimiter);

// Stricter rate limiter specifically for public enquiry submissions
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many enquiries submitted from this connection. Please wait a few minutes and try again.',
  },
});

const PHONE_REGEX = /^[0-9]{10}$/;
const PIN_CODE_REGEX = /^[1-9][0-9]{5}$/;

const ALLOWED_SERVICE_TYPES = new Set([
  'Solar Rooftop (PM Surya Ghar Subsidy)',
  'Residential Solar (Non-PM Scheme)',
  'Commercial Solar Plant',
  'Farm Solar Water Pump (PM-KUSUM)',
  'Rechargeable Torches Bulk Purchase',
]);

const ALLOWED_BILL_RANGES = new Set([
  '',
  'Below ₹2,500',
  '₹2,500 - ₹5,000',
  '₹5,000 - ₹10,000',
  'Above ₹10,000',
  'Bulk Torch Inquiry',
]);

function cleanString(value, maxLen = 150) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

// Constant-time comparison to protect admin endpoint token checks
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// Require ADMIN_API_KEY for reading customer enquiry records (fail-closed)
function requireAdminAuth(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();
  if (!configuredKey || configuredKey.length < 16) {
    return res.status(403).json({
      success: false,
      error: 'Enquiry listing endpoint is disabled until ADMIN_API_KEY is configured.',
    });
  }

  const authHeader = req.get('authorization') || '';
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const providedKey = bearerToken || (req.get('x-admin-key') || '').trim();

  if (!providedKey || !safeEqual(providedKey, configuredKey)) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized access.',
    });
  }

  return next();
}

// Connect to MongoDB Atlas
const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error('❌ MONGODB_URI not defined in .env');
  process.exit(1);
}

mongoose.set('strictQuery', true);
mongoose
  .connect(mongoUri, { serverSelectionTimeoutMS: 10000 })
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// Inquiry schema (new fields optional at schema level so existing records remain valid)
const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 15 },
    cityVillage: { type: String, trim: true, default: '', maxlength: 100 },
    district: { type: String, trim: true, default: '', maxlength: 100 },
    state: { type: String, trim: true, default: '', maxlength: 100 },
    pinCode: { type: String, trim: true, default: '', maxlength: 6 },
    location: { type: String, required: true, trim: true, maxlength: 350 },
    type: { type: String, required: true, trim: true, maxlength: 120 },
    bill: { type: String, required: false, trim: true, default: '', maxlength: 60 },
    emailNotified: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: 'inquiries' }
);

const Contact = mongoose.model('Contact', contactSchema);

// POST /api/inquiries — Public customer enquiry endpoint
app.post('/api/inquiries', inquiryLimiter, async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ success: false, error: 'Invalid request body.' });
    }

    const name = cleanString(req.body.name, 120);
    const phone = cleanString(req.body.phone, 15).replace(/\D/g, '');
    const cityVillage = cleanString(req.body.cityVillage, 100);
    const district = cleanString(req.body.district, 100);
    const state = cleanString(req.body.state, 100);
    const pinCode = cleanString(req.body.pinCode, 10).replace(/\D/g, '');
    const type = cleanString(req.body.type, 120);
    const bill = cleanString(req.body.bill, 60);

    if (!name || !phone || !type) {
      return res.status(400).json({
        success: false,
        error: 'Full name, phone number, and service/product type are required.',
      });
    }

    if (!PHONE_REGEX.test(phone)) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid 10-digit Indian mobile number.',
      });
    }

    if (!cityVillage || !district || !state || !pinCode) {
      return res.status(400).json({
        success: false,
        error: 'City / Village, District, State, and PIN Code are all required.',
      });
    }

    if (!PIN_CODE_REGEX.test(pinCode)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid 6-digit Indian PIN code.',
      });
    }

    if (!ALLOWED_SERVICE_TYPES.has(type)) {
      return res.status(400).json({
        success: false,
        error: 'Selected service or product is not valid.',
      });
    }

    if (!ALLOWED_BILL_RANGES.has(bill)) {
      return res.status(400).json({
        success: false,
        error: 'Selected monthly electricity bill range is not valid.',
      });
    }

    const formattedLocation = `${cityVillage}, ${district}, ${state} - ${pinCode}`;

    // Save enquiry to MongoDB first so a mailing failure can never lose customer data
    const contact = new Contact({
      name,
      phone,
      cityVillage,
      district,
      state,
      pinCode,
      location: formattedLocation,
      type,
      bill,
    });

    await contact.save();

    // Send email notification safely (non-blocking for data integrity, truthful result)
    let emailStatus = { sent: false, configured: isEmailConfigured() };
    if (!contact.emailNotified) {
      emailStatus = await sendEnquiryNotification(contact);
      if (emailStatus.sent) {
        contact.emailNotified = true;
        await contact.save().catch((err) => {
          console.error('Failed to update emailNotified flag:', err.message);
        });
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully.',
      inquiryId: contact._id,
      emailNotification: {
        configured: emailStatus.configured,
        sent: emailStatus.sent,
      },
    });
  } catch (err) {
    console.error('Error saving inquiry:', err.message);
    return res.status(500).json({
      success: false,
      error: 'Unable to process your enquiry right now. Please try again later.',
    });
  }
});

// GET /api/inquiries — Protected admin endpoint (never publicly exposed)
app.get('/api/inquiries', requireAdminAuth, async (req, res) => {
  try {
    const inquiries = await Contact.find().sort({ createdAt: -1 }).lean();
    return res.json({
      success: true,
      count: inquiries.length,
      inquiries,
    });
  } catch (err) {
    console.error('Error fetching inquiries:', err.message);
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch inquiries.',
    });
  }
});

// Public health check (no secrets or sensitive data)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    databaseConnected: mongoose.connection.readyState === 1,
    emailConfigured: isEmailConfigured(),
  });
});

// Error handler for CORS / malformed JSON / unexpected errors
app.use((err, req, res, next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: 'Malformed JSON payload.' });
  }
  if (err?.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ success: false, error: 'Cross-origin request blocked.' });
  }
  console.error('Unhandled server error:', err?.message || err);
  if (res.headersSent) return next(err);
  return res.status(500).json({ success: false, error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
});
