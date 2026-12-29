// server/index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';

// __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(bodyParser.json());

const PIN_CODE_REGEX = /^[1-9][0-9]{5}$/;

// Connect to MongoDB
const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error('❌ MONGODB_URI not defined in .env');
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Inquiry schema (new structured fields are optional at schema level to preserve existing records)
const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    cityVillage: { type: String, trim: true, default: '' },
    district: { type: String, trim: true, default: '' },
    state: { type: String, trim: true, default: '' },
    pinCode: { type: String, trim: true, default: '' },
    location: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    bill: { type: String, required: false, trim: true, default: '' },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: 'inquiries' }
);

const Contact = mongoose.model('Contact', contactSchema);

// API route to receive inquiries
app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, phone, cityVillage, district, state, pinCode, location, type, bill } =
      req.body || {};

    if (!name?.trim() || !phone?.trim() || !type?.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Name, phone number, and service/product type are required.',
      });
    }

    if (!cityVillage?.trim() || !district?.trim() || !state?.trim() || !pinCode?.trim()) {
      return res.status(400).json({
        success: false,
        error: 'City / Village, District, State, and PIN Code are all required.',
      });
    }

    const cleanPin = pinCode.trim();
    if (!PIN_CODE_REGEX.test(cleanPin)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid 6-digit Indian PIN code.',
      });
    }

    const formattedLocation =
      location?.trim() ||
      `${cityVillage.trim()}, ${district.trim()}, ${state.trim()} - ${cleanPin}`;

    const contact = new Contact({
      name: name.trim(),
      phone: phone.trim(),
      cityVillage: cityVillage.trim(),
      district: district.trim(),
      state: state.trim(),
      pinCode: cleanPin,
      location: formattedLocation,
      type: type.trim(),
      bill: bill ? bill.trim() : '',
    });

    await contact.save();
    res.status(201).json({ success: true, message: 'Inquiry saved', inquiry: contact });
  } catch (err) {
    console.error('Error saving inquiry:', err);
    res.status(500).json({ success: false, error: 'Failed to save inquiry' });
  }
});

// Retrieve inquiries with structured location fields (and legacy location fallback)
app.get('/api/inquiries', async (req, res) => {
  try {
    const inquiries = await Contact.find().sort({ createdAt: -1 }).lean();
    res.json({
      success: true,
      count: inquiries.length,
      inquiries,
    });
  } catch (err) {
    console.error('Error fetching inquiries:', err);
    res.status(500).json({ success: false, error: 'Failed to fetch inquiries' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: 'mongodb' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
});
