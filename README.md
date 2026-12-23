# MediSync – Healthcare Appointment Booking Platform

MediSync is a full-stack healthcare appointment booking platform that connects patients with verified medical specialists. Patients can discover doctors, book appointments, make secure payments, and receive AI-powered initial health guidance. Doctors can manage their schedules and patient consultations, while administrators oversee platform operations.

## Live Deployment

- **Frontend:** https://medisync-care-booking-client.vercel.app/
- **Backend API:** https://medisync-care-booking-server.vercel.app/

## Project Repositories

- **Frontend:** [GitHub Repository](https://github.com/pranta77/MediSync-care-booking-client)
- **Backend:** [GitHub Repository](https://github.com/pranta77/MediSync-care-booking-server)

## Demo Credentials

Use the following demo accounts to explore the different dashboard roles.

| Role              | Email                               | Password                       |
| ----------------- | ----------------------------------- | ------------------------------ |
| Admin             | [Admin demo email will come soon]   | [Demo password will come soon] |
| Doctor / Operator | [Doctor demo email will come soon]  | [Demo password will come soon] |
| Patient           | [Patient demo email will come soon] | [Demo password will come soon] |

_Replace these placeholders with verified demo account credentials before submission. Never publish personal or production passwords._

## Key Features

### Authentication & Authorization

- Email and password authentication.
- Google authentication.
- Role-based access for Admin, Doctor (Operator), and Patient.
- Protected dashboard routes and authorization.

### Patient Features

- Browse and search medical specialists.
- Filter doctors by department, location, and consultation fees.
- View doctor profiles and available consultation slots.
- Book and cancel eligible appointments.
- View appointment history and payment records.
- Download payment receipts.
- Manage personal profile information and profile image.

### Doctor / Operator Features

- Submit doctor applications.
- Manage consultation schedules and available slots.
- View patient appointments and patient queues.
- Manage consultation progress.
- Provide digital prescriptions and consultation notes.
- View analytics and earnings.

### Admin Features

- Review, approve, or reject doctor applications.
- Manage doctors and user accounts.
- Suspend or reactivate doctor accounts.
- Monitor platform analytics and transactions.

### AI Health Assistant

- AI-powered health questions and symptom interaction using Google Gemini.
- Initial health guidance and medical department recommendations.
- Suggestions for relevant available specialists.
- Emergency symptom detection and warnings.
- Medical safety disclaimers.

**Medical Disclaimer:** The AI Health Assistant provides informational guidance only. It does not diagnose medical conditions or replace professional medical advice.

### Additional Pages

- Home page with featured specialists and departments.
- About Us page.
- Contact page with support ticket submission.
- Departments page.

## Technology Stack

### Frontend

- Next.js
- React
- JavaScript
- Tailwind CSS
- Shadcn UI
- Lucide React
- Framer Motion

### Backend

- Node.js
- Express.js
- MongoDB
- Better Auth
- JWT Authentication
- Stripe
- Google Gemini API

### Deployment & Services

- Vercel
- MongoDB Atlas
- ImgBB

## Local Setup Guide

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Required API credentials for authentication, payments, image uploads, and AI integration

### 1. Clone the Repositories

Clone the frontend:

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
cd medisync-care-booking-client
```

Clone the backend separately:

```bash
git clone YOUR_BACKEND_REPOSITORY_URL
cd medisync-care-booking-server
```

### 2. Install Dependencies

Run the following command in both the frontend and backend project directories:

```bash
npm install
```

### 3. Configure Frontend Environment Variables

Create a `.env.local` file in the frontend project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

### 4. Configure Backend Environment Variables

Create a `.env` file in the backend project root and configure the required values for:

- MongoDB connection
- Better Auth
- JWT authentication
- Stripe
- Google OAuth (if enabled)
- Google Gemini API

Use the variable names defined in the backend source code. Keep all secret values private.

**Important:** Never commit `.env` or `.env.local` files to GitHub.

### 5. Start the Backend

From the backend project directory:

```bash
node index.js
```

The backend runs at:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open another terminal in the frontend project directory:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## License

This project was developed as a healthcare appointment booking platform assignment.
