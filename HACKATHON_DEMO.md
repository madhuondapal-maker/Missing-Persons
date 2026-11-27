# 🏆 SMART MISSING DIARY — Hackathon Demo Script

**AI-Powered National Missing Person Assistance Platform | India**

> *"Every Missing Person Deserves to Be Found."*

---

## ⚡ Quick Setup (Before Presentation)

```bash
cd "D:\anti missing web"
npm install
npx prisma db push
node prisma/seed.js
npm run dev -- --port 3030
```

Open browser: **http://localhost:3030**

---

## 🎯 Demo Flow (12–15 minutes)

### Step 1: Dashboard Overview (2 min)

1. Open **http://localhost:3030**
2. Point out:
   - **Live statistics** — 5 Total Cases, 3 Active, 1 Solved, 1 Pending (from real database)
   - **Dark/Light mode toggle** (top right)
   - **Language selector** — switch to Hindi or Bengali
   - **SOS Emergency Button** (top right, red button)
3. Click the **SOS** button → Confirm modal shows → Click "Call 112" → Phone dialer opens with 112
4. Click the **ACTIVE CASES** stat card → Search panel opens with "ACTIVE" filter pre-applied

### Step 2: Search Existing Cases (1 min)

1. Use the search bar — type "Delhi" or "Rahul" or any name
2. Use filters: State → "Delhi", Status → "ACTIVE"
3. Click any case card → Public report page opens in `/report/SMD-2026-XXXXXX`
4. Show the AI-generated public appeal and standardized summary

### Step 3: Report a Missing Person (5 min)

1. Click **"REPORT A MISSING PERSON"** button (blue primary button)
2. **OTP Modal appears:**
   - Enter any valid 10-digit number (e.g., 9876543210)
   - Click "SEND OTP"
   - The 6-digit OTP appears in the response with "⚠️ DEMO ONLY" label
   - Enter the OTP in the 6 boxes
   - Click "VERIFY OTP" → Session created
3. **Camera Verification Modal:**
   - Camera opens (allow permission)
   - Click "Capture Photo"
   - Gemini AI analyzes photo quality (or demo fallback if no API key)
   - Click "Skip for Demo" if needed
4. **7-Step Missing Person Form:**
   - Step 1: Personal Details (name, age, gender, blood group)
   - Step 2: Physical Description (height, hair, eyes, clothing)
   - Step 3: Disappearance Details (date, time, location, circumstances)
   - Step 4: Guardian Details (contact person info)
   - Step 5: Police Information (optional FIR details)
   - Step 6: Declaration (legal consent)
   - Step 7: AI Enhancement — Gemini generates standardized summary, public appeal, keywords
   - Submit → **Report Card Modal** appears with Application ID

### Step 4: Report Card & Social Sharing (2 min)

1. Show the **generated Application ID** (e.g., SMD-2026-000006)
2. Switch to "Share Alert" tab
3. Click "WhatsApp" → Pre-filled message opens
4. Click "Copy" → URL copied
5. Click "Download PDF" → Professional PDF downloaded
6. Click "Public Report Page" → Opens `/report/SMD-2026-000006`

### Step 5: Public Sighting Submission (2 min)

1. On the public report page, click **"I HAVE SEEN THIS PERSON — Report Sighting"**
2. Fill in:
   - Contact: 9876543210
   - Location: Connaught Place, New Delhi
   - Description: "Saw a person matching the description near the metro station..."
   - Check the consent checkbox
3. Submit → **Gemini AI analyzes sighting** (confidence level, possible match, recommendation)
4. Result shown immediately

### Step 6: Admin / Police Portal (1 min)

1. Navigate to **/admin**
2. Show the cases table with all 5 entries + status badges
3. Change a case status (dropdown) → Database updates live
4. Show the sightings list with AI analysis results

---

## 🧠 Technical Highlights to Mention

| Feature | Technology |
|---------|-----------|
| AI Report Generation | Google Gemini 1.5 Flash API |
| AI Sighting Analysis | Gemini with structured JSON output |
| AI Photo Quality Check | Gemini Vision |
| Database | SQLite (Prisma ORM) → PostgreSQL-ready |
| Authentication | Demo OTP with bcrypt hashing + expiry |
| Multi-language | English, Hindi, Bengali |
| Theme | Dark/Light mode (Tailwind CSS) |
| PDF Export | html2canvas + jsPDF |
| Emergency | SOS → tel:112 (native dialer) |
| Sharing | WhatsApp, Telegram, Facebook, Native Share API |

---

## 🔑 Key Architecture Points

- **Never exposes API keys** — all Gemini calls go through Next.js server-side API routes
- **Demo Mode** — works 100% without any paid services; Gemini API is optional
- **Privacy-first** — guardian contact details are never shown publicly
- **Legal compliance** — platform includes statutory disclaimers about misuse

---

## 🌐 API Endpoints Reference

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/stats` | GET | Live dashboard statistics |
| `/api/otp/send` | POST | Send/generate OTP |
| `/api/otp/verify` | POST | Verify OTP, return session |
| `/api/ai/verify-photo` | POST | Gemini photo quality analysis |
| `/api/cases` | GET/POST | Search or create cases |
| `/api/cases/[id]` | GET/PATCH | Case detail or status update |
| `/api/sightings` | POST | Submit sighting + AI analysis |
| `/api/share/telegram` | POST | Telegram bot dispatch |

---

## ⚙️ Environment Configuration

Edit `.env` to enable features:

```env
# Required for real AI features
GEMINI_API_KEY=your_key_here

# Set to false for live mode
DEMO_MODE=true

# Optional: Telegram alerts
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHANNEL_ID=

# Optional: Firebase phone OTP
FIREBASE_SERVICE_ACCOUNT_JSON=
```

---

## 🚀 Production Deployment

```bash
# Build for production
npm run build

# Deploy to Vercel
npx vercel --prod
```

Replace SQLite with PostgreSQL by updating `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

---

*Built with ❤️ for Hackathon 2026 | Smart Missing Diary Team*
