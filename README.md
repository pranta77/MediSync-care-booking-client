<!-- This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details. -->



# MediSync – Healthcare Care Booking Platform

MediSync is a full-stack healthcare appointment booking platform designed to connect patients with verified medical specialists. Patients can discover doctors, book appointments, make secure payments, and receive AI-powered initial health guidance. Doctors can manage schedules and patient consultations, while administrators oversee platform operations.

## Live Deployment

- **Frontend:** https://medisync-care-booking-client.vercel.app/
- **Backend API:** https://medisync-care-booking-server.vercel.app/

## Test Credentials

Use the following demo accounts to explore the different dashboard roles.

| Role | Email | Password |
|---|---|---|
| Admin | [Admin demo email] | [Demo password] |
| Doctor / Operator | [Doctor demo email] | [Demo password] |
| Patient | [Patient demo email] | [Demo password] |

*Replace these placeholders with working demo account credentials before submitting the project. Do not publish personal or production passwords.*

## Key Features

### Authentication & Authorization
- Email and password authentication.
- Google login integration.
- Role-based access for Admin, Doctor (Operator), and Patient.
- Protected dashboard routes and account authorization.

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
- Review and approve or reject doctor applications.
- Manage doctors and user accounts.
- Suspend or reactivate doctor accounts.
- Monitor platform analytics and transactions.

### AI Health Assistant
- AI-powered health question and symptom interaction using Google Gemini.
- Initial health guidance and medical department recommendations.
- Suggestions for relevant available specialists.
- Emergency symptom warnings and medical safety disclaimers.

### Additional Pages
- Home page with featured specialists and departments.
- About Us page.
- Contact page with support ticket submission.
- Departments page.

## Technology Stack

**Frontend**
- Next.js
- React
- JavaScript
- Tailwind CSS
- Shadcn UI
- Lucide React
- Framer Motion

**Backend**
- Node.js
- Express.js
- MongoDB
- Better Auth
- JWT Authentication
- Stripe
- Google Gemini API

**Deployment**
- Vercel
- MongoDB Atlas

## Local Setup Guide

### Prerequisites
- Node.js installed
- npm installed
- MongoDB Atlas account
- Required API credentials for authentication, payments, image uploads, and AI integration

### 1. Clone the Frontend Repository

```bash
git clone [YOUR_FRONTEND_REPOSITORY_URL]
cd medisync-care-booking-client
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the frontend project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Configure the required backend environment variables in the backend project's `.env` file. These include the MongoDB connection, Better Auth configuration, Stripe credentials, Google OAuth credentials (if enabled), and Gemini API key.

Never commit `.env` or `.env.local` files to GitHub.

### 4. Start the Backend

Open a terminal in the backend project directory:

```bash
npm install
node index.js
```

The backend runs at:

```text
http://localhost:5000
```

### 5. Start the Frontend

Open another terminal in the frontend project directory:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## Project Repositories

- **Frontend:** `medisync-care-booking-client`
- **Backend:** `medisync-care-booking-server`

## License

This project was developed as a healthcare care booking platform assignment.