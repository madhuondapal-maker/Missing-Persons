# SMART MISSING DIARY
### AI-Powered National Missing Person Assistance Platform | India

> "Every Missing Person Deserves to Be Found."

A complete, production-ready full-stack web application built for a college hackathon demonstration. SMART MISSING DIARY is a Gemini AI-powered platform that helps families across India report missing persons, generate structured reports, distribute verified public alerts, receive public sightings, and track case progress.

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Clone or Navigate to the Project

```bash
cd "D:\anti missing web"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
# Copy the example .env
cp .env.example .env
```

Edit `.env` and configure:

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | Optional (for AI) | Google Gemini API key from [aistudio.google.com](https://aistudio.google.com) |
| `GEMINI_MODEL` | Optional | Default: `gemini-1.5-flash` |
| `DEMO_MODE` | Auto | `true` enables demo OTP display (default) |
| `NEXT_PUBLIC_APP_URL` | Optional | Your deployment URL |
| `TELEGRAM_BOT_TOKEN` | Optional | Telegram Bot token for live alert dispatch |
| `TELEGRAM_CHANNEL_ID` | Optional | Channel/Group ID for Telegram alerts |

### 4. Initialize & Seed Database

```bash
npm run db:push     # Create SQLite database schema
npm run db:seed     # Seed with 5 realistic national sample cases
```

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📱 Application Pages & Features

| Page | URL | Description |
|------|-----|-------------|
| Home Dashboard | `/` | Hero, live stats, search, SOS button |
| Search Cases | `/search` | Full national case directory with filters |
| Public Report | `/report/[ID]` | Shareable case detail + sighting submission |
| Social Awareness | `/social` | Multi-platform sharing center |
| About | `/about` | Platform information and technology stack |
| Police/Admin Portal | `/admin` | Case management + sighting verification |

---

## 🏗️ Architecture & Technology Stack

### Frontend
- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — Cyber-inspired dark/light design system
- **Lucide Icons** — Professional icon library
- **React Hooks** — State management

### Backend
- **Next.js API Routes** — `/api/*`
- **Prisma ORM** — Type-safe database layer
- **SQLite** — Zero-config local database (upgradeable to PostgreSQL)

### AI Engine
- **Google Gemini API** (`@google/generative-ai`)
  - Reporter photo quality verification
  - Multilingual report standardization (English/Hindi/Bengali)
  - AI-generated public appeal messages
  - Public sighting consistency analysis

### Database Schema
- `Case` — Full missing person profile with 50+ fields
- `Sighting` — Public witness submissions with AI analysis
- `OtpVerification` — Secure OTP with hashing and expiry

---

## 🛡️ Security Features

- **Mobile OTP verification** — SHA-256 hashed, rate-limited, expiry-enforced
- **API keys never exposed** to frontend
- **Reporter identity photo** stored server-side with restricted access
- **Input validation** on all forms and API routes
- **Privacy controls** — Guardian contact details not publicly exposed

---

## 🤖 AI Features (Gemini)

| Feature | Trigger | Description |
|---------|---------|-------------|
| Photo Quality Check | After camera capture | Evaluates lighting, blur, face visibility |
| Report Enhancement | On case submission | Standardizes multilingual input, generates public appeal |
| Sighting Analysis | On sighting submission | Compares sighting against missing person profile |

> Works fully in **demo mode without a Gemini API key** using intelligent deterministic fallbacks.

---

## 📊 Demo Cases (Pre-seeded)

| ID | Name | Age | State | Status |
|----|------|-----|-------|--------|
| SMD-2026-000001 | Aarav Sharma | 10 | Delhi | ACTIVE |
| SMD-2026-000002 | Ananya Sen | 23 | West Bengal | ACTIVE |
| SMD-2026-000003 | Rameshwar Patil | 72 | Maharashtra | SOLVED |
| SMD-2026-000004 | Kavya Murthy | 18 | Karnataka | PENDING |
| SMD-2026-000005 | Mohammed Irfan | 28 | Uttar Pradesh | ACTIVE |

---

## 🗂️ Project Structure

```
D:\anti missing web\
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── stats/route.ts         # Live dashboard statistics
│   │   │   ├── otp/send/route.ts      # OTP generation (demo + live)
│   │   │   ├── otp/verify/route.ts    # OTP verification + session
│   │   │   ├── cases/route.ts         # List + create missing person cases
│   │   │   ├── cases/[id]/route.ts    # Get + update specific case
│   │   │   ├── sightings/route.ts     # Submit + list public sightings
│   │   │   ├── ai/verify-photo/route.ts  # Gemini photo quality API
│   │   │   └── share/telegram/route.ts   # Telegram bot dispatch
│   │   ├── page.tsx                   # Home dashboard
│   │   ├── search/page.tsx            # National search
│   │   ├── report/[id]/page.tsx       # Public case detail + sighting form
│   │   ├── social/page.tsx            # Sharing center
│   │   ├── about/page.tsx             # Platform information
│   │   ├── admin/page.tsx             # Police/admin portal
│   │   ├── layout.tsx                 # Root layout
│   │   └── globals.css                # Global styles + design tokens
│   ├── components/
│   │   ├── Navbar.tsx                 # Responsive nav with language & theme
│   │   ├── SOSModal.tsx               # Emergency 112 modal
│   │   ├── OTPModal.tsx               # Mobile verification (demo/live)
│   │   ├── CameraVerificationModal.tsx # Reporter photo + AI quality check
│   │   ├── MissingPersonForm.tsx      # 7-step missing person form
│   │   ├── ReportCardModal.tsx        # AI report card + social sharing
│   │   └── SearchPanel.tsx            # Case search with filters
│   ├── lib/
│   │   ├── prisma.ts                  # Prisma singleton client
│   │   ├── gemini.ts                  # Google Gemini AI wrapper (3 functions)
│   │   ├── translations.ts            # EN/HI/BN language strings
│   │   └── utils.ts                   # cn() + formatDate()
│   └── context/
│       ├── ThemeContext.tsx            # Dark/light mode
│       └── LanguageContext.tsx         # EN/HI/BN selection
├── prisma/
│   ├── schema.prisma                  # Database schema (SQLite/PostgreSQL)
│   └── seed.js                        # 5 realistic seed cases
├── .env                               # Environment variables
├── .env.example                       # Template
├── package.json
├── tailwind.config.ts
└── next.config.mjs
```

---

## 🌐 Deployment (Vercel)

```bash
npm run build
```

For Vercel deployment:
1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables in Vercel dashboard
4. Set `DATABASE_URL` to a PostgreSQL connection string (Neon, Supabase, etc.)
5. Update `schema.prisma` provider from `sqlite` to `postgresql`

---

## ⚖️ Legal Notice

This platform is an AI-assisted prototype built for educational and hackathon demonstration purposes. It does not replace an official police complaint, FIR, or Missing Person Diary. All features that relate to identity verification, law enforcement communication, or government databases are prototype demonstrations only.

Submitting false information may have legal consequences under applicable Indian laws.

---

## 🧑‍💻 Built With

- Google Gemini AI — AI analysis engine
- Next.js / Vercel — Full-stack framework
- Prisma — Database ORM
- Tailwind CSS — UI system
- Lucide Icons — Icon library
