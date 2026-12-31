# JAI INDUSTRIES – Solar Energy & Lighting Solutions

A modern, responsive business website for **JAI INDUSTRIES**, showcasing solar energy solutions, rooftop solar installations, agricultural solar systems, and rechargeable lighting products.

The website is designed to help residential, commercial and agricultural customers explore solar solutions, learn about available government schemes, discover products and submit enquiries directly to the company.

**Website:** = https://jaiindustries-nine.vercel.app/

---

## About JAI INDUSTRIES

JAI INDUSTRIES is a solar energy and lighting solutions business based in Bali, Pali, Rajasthan, India.

The company focuses on providing practical energy solutions for households, businesses and agricultural requirements, along with rechargeable torches and emergency lighting products.

### Our Services

- **PM Surya Ghar Yojana:** Rooftop solar installation assistance and guidance regarding the PM Surya Ghar Muft Bijli Yojana.
- **Residential Solar Solutions:** Solar installation solutions for homes and residential properties.
- **Commercial & Industrial Solar:** Solar energy solutions for commercial establishments and industrial requirements.
- **Agricultural Solar Solutions:** Solar-powered water pumps and other solar solutions for agricultural applications.
- **Rechargeable Torches & Lighting:** Rechargeable torches and emergency lighting products for households, outdoor activities and power-cut situations.

---

## Website Features

### 1. Modern and Responsive Interface
- Professional homepage with modern UI/UX.
- Responsive layouts for desktop, tablet and mobile devices.
- Consistent company branding and visual identity.
- Easy-to-use navigation and contact options.

### 2. Solar Energy Services
- Dedicated sections for PM Surya Ghar and non-PM solar installations.
- Residential, commercial and industrial solar solutions.
- Agricultural solar solutions and water pump information.
- Clear service descriptions and enquiry call-to-action buttons.

### 3. Rechargeable Torch Product Showcase
- Product photography featuring JAI INDUSTRIES rechargeable torches.
- Multiple product angles and product presentation.
- Emergency lighting and outdoor-use promotional visuals.
- Direct product enquiry options.

### 4. Multilingual Support
- English and Hindi language support.
- Language switching across website sections.
- Consistent translations for navigation, services, products and enquiries.
- Correct Hindi company branding: **जय इंडस्ट्रीज**.

### 5. Customer Enquiry System
Customers can submit enquiries through the website by providing:

- Name and mobile number.
- City or village.
- District and state.
- PIN code.
- Required service or product.
- Electricity bill details, where applicable.

Enquiry submissions are processed through the backend and stored in MongoDB.

### 6. Email Notifications
The enquiry workflow supports company email notifications after successful enquiry submission, subject to the configured email service and credentials.

### 7. FAQ and Customer Information
- Frequently Asked Questions about solar installations and products.
- Information about PM Surya Ghar Yojana.
- Guidance on services and enquiry procedures.
- Dedicated customer contact options.

---

## Technology Stack

The project uses a full-stack web architecture.

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Styling | CSS |
| Backend | Node.js |
| API Framework | Express.js |
| Database | MongoDB |
| Database Integration | Mongoose |
| Version Control | Git & GitHub |
| Deployment | Vercel / Configured Hosting |

*Refer to the project dependencies and configuration files for the exact installed package versions and deployment setup.*

---

## Project Structure

```text
JAI-INDUSTRIES/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   ├── assets/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── index.js
│   └── ...
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

*The structure above is illustrative. Refer to the actual repository for the complete directory structure.*

---

## Getting Started

### Prerequisites

Ensure the following are installed:

- Node.js
- npm
- MongoDB Atlas account or an accessible MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd <PROJECT_DIRECTORY>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the location expected by the backend.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Add any additional environment variables required by the configured email service or frontend API.

**Important:** Never commit `.env` files, database credentials, SMTP passwords or other secret keys to GitHub.

### 4. Start the Development Server

Start the frontend:

```bash
npm run dev
```

Start the backend in a separate terminal:

```bash
npm run server
```

The backend and frontend should run on their configured local ports.

### 5. Production Build

```bash
npm run build
```

Refer to `package.json` for the available scripts.

---

## Enquiry Workflow

The website follows this general enquiry process:

1. A customer visits the website.
2. The customer selects a required solar service or lighting product.
3. The customer completes the enquiry form.
4. The frontend submits the enquiry to the backend API.
5. The backend validates the submitted information.
6. The enquiry is stored in MongoDB.
7. A company email notification is triggered when email integration is configured.

---

## Security Considerations

- Keep environment variables and credentials private.
- Validate and sanitize enquiry data on the backend.
- Configure appropriate CORS policies.
- Protect customer enquiry records from unauthorized access.
- Use HTTPS in production.
- Apply appropriate API rate limiting and request validation.
- Keep project dependencies updated.

---

## Deployment

The frontend can be deployed using a supported hosting platform such as Vercel, with the backend hosted and configured separately where required.

Before production deployment:

- Configure production environment variables.
- Set the correct frontend API URL.
- Configure database access and network restrictions.
- Set appropriate CORS origins.
- Verify email notification functionality.
- Test enquiry submission and database storage.
- Test desktop and mobile responsiveness.
- Review security and production configuration.

---

## Contact Us

**JAI INDUSTRIES – Solar & Lighting Solutions**

📍 New Bus Stand, Bali, District Pali, Rajasthan, India.

📞 +91 9828104233

📞 +91 9783588201

💬 WhatsApp: Contact us using the WhatsApp link available on the website.

📧 --

---

## License

This project is developed for JAI INDUSTRIES.

All company branding, product photographs, logos and business-related content belong to their respective owners. Unauthorized commercial reuse is not permitted without appropriate permission.
