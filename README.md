# Raahsaathi: AI-Assisted Healthcare Access & Emergency Support System

> **“Your Companion on the Road to Better Health”**  
> **Project Context:** Anveshana Innovation Project  
> **Theme:** UN Sustainable Development Goal 3 (SDG 3) — Good Health and Well-being  
> **Target Audience:** Patients, rural & semi-urban communities, doctors, hospitals, clinics, pharmacies, and state healthcare administrators.

---

## 1. Executive Summary & Innovation Thesis

In semi-urban and rural regions (such as Bhopal, Sehore, and Raisen districts in Madhya Pradesh), patients frequently travel 30+ kilometres without knowing whether an accredited doctor is available, whether pharmacies stock essential medicines, or whether an acute condition warrants emergency hospital admission.

**Raahsaathi** bridges this critical gap through an integrated digital healthcare platform:

$$\text{Symptoms} \longrightarrow \text{AI Guidance} \longrightarrow \text{Verified Doctor} \longrightarrow \text{Consultation} \longrightarrow \text{Prescription Vault} \longrightarrow \text{Pharmacy Stock} \longrightarrow \text{Medicine Access} \longrightarrow \text{Emergency 108}$$

### Core Innovations
1. **Responsible Non-Diagnostic AI Triage**: Educational triage adhering to clinical safety rules, featuring **immediate red-flag emergency detection** that prioritizes urgent hospital guidance.
2. **Zero-Quackery Verified Provider Network**: Strict multi-stage administrative review verifying State Medical Council (MPMC/NMC) registration and FDA drug licenses before granting verified status.
3. **Controlled Consultation-to-Dispensation Workflow**: Tamper-evident electronic prescriptions issued by doctors sync directly into the patient's vault; Schedule H antibiotics cannot be ordered without attaching a verified prescription.
4. **Grassroots Maternal & Child Health**: Deep linkage to frontline ASHA Sahayogini workers, antenatal care (ANC) timelines, and Universal Immunization Programme (UIP) schedules.
5. **Integrated 24x7 Emergency Grid**: Rapid dispatch for 108 Ambulance, 102 Janani Express, level-1 trauma facilities, free ICU beds, and broadcast public health advisories.

---

## 2. Implemented Modules & Capabilities

| Module | Features Implemented |
|---|---|
| **Module 1: AI Symptom Assessment** | Guided multi-step form (age, duration, severity, searchable symptom tags, pre-existing conditions, free text), real-time emergency red flag detection, structured risk output, educational explanations, recommended specialist, self-care guidance, questions for doctor. |
| **Module 2: Verified Provider Network** | Multi-category directory (Doctors, Hospitals/CHCs, Pharmacies), filter by specialty, distance km, consultation modes (In-person, Video, Audio), registration authority, provider registration application form with demo document attachments. |
| **Module 3: Doctor Consultation & Telemedicine** | In-person slot booking, simulated encrypted telemedicine video room with camera preview, live consultation notes, vitals display, and clinical queues. |
| **Module 4: Prescription Vault** | Digital doctor-issued prescriptions, scanned physical slip upload with simulated OCR extraction, QR/tamper seal, one-click "Order Prescribed Medicines" bridging to pharmacy. |
| **Module 5: Medicine Stock & Ordering** | Brand & generic catalog (e.g. Paracetamol, Augmentin 625, ORS, Azithromycin), live pharmacy stock quantities & timestamps, strict prescription attachment enforcement for Schedule H drugs, home delivery vs store pickup. |
| **Module 6: Maternal & Child Healthcare** | Antenatal care (ANC) 4-visit timeline, gestational tracking, high-risk maternal danger signs, Universal Immunization Programme (UIP) vaccine tracker with batch numbers, ASHA worker hotline. |
| **Module 7: Emergency Support & Alerts** | 108, 102, 112, 104 1-click call shortcuts, 24x7 trauma hospital capacities with free ICU bed counts, critical first-aid guides (Cardiac, Breathlessness, Snake bite, Heatstroke), public health alerts. |
| **Module 8: Doctor Dashboard** | Dr. Rajesh Verma, MD profile (MPMC/2010/88341), patient consultation queue, vitals recorder (BP, SpO2, Temp, Pulse), diagnosis builder, digital prescription generator. |
| **Module 9: Hospital & Clinic Dashboard** | Bhopal Memorial CHC profile, 24x7 emergency status, ICU bed management, affiliated doctor rosters, referral logs. |
| **Module 10: Pharmacy Dashboard** | Sanjeevani Medicos profile, FDA drug license, live inventory stock editor, prescription verification review, order fulfillment workflow (Submitted → Verified → Preparing → Ready for Pickup → Completed). |
| **Module 11: Administrator Dashboard** | State Health Directorate portal, provider verification review queue with document inspector (Approve, Request Info, Reject), community alert broadcast studio, demo data reset controller. |
| **Module 12: 17-Step Master Demo Tour** | Guided scenario player implementing Section 17 of the Master Prompt with step-by-step narration, role auto-switch, and screen jump actions. |

---

## 3. Demo Accounts & Roles

A top demo toolbar allows judges to switch instantaneously between all 5 stakeholder roles:

1. **Patient**: Ananya Sharma (`user-patient-1`, Bhopal - Arera Colony)
2. **Doctor**: Dr. Rajesh Verma, MD Medicine (`user-doc-1`, MPMC/2010/88341)
3. **Hospital**: Bhopal Memorial Community Health Centre (`user-hosp-1`)
4. **Pharmacy**: Sanjeevani Medicos & Care (`user-pharm-1`, FDA License)
5. **Administrator**: Dr. Alok Mathur, Directorate of Health Services MP (`user-admin-1`)

---

## 4. Run & Setup Instructions

### Prerequisites
- Node.js version 18 or higher (Node v26.7.0 verified)
- npm version 9 or higher

### Installation & Launch

1. Clone or navigate to the repository directory:
   ```bash
   cd /Users/rishabhdubey/Downloads/RAAHSAATHI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173` to explore the live application.

4. Build production bundle:
   ```bash
   npm run build
   ```

5. Preview the production build:
   ```bash
   npm run preview
   ```

---

## 5. Demonstration Walkthrough Scenario (17 Steps)

To demonstrate the full end-to-end integration during the Anveshana competition evaluation:
1. Click the **"17-Step Master Demo"** button on the top navigation bar.
2. The modal guides you through the full sequence:
   - **Step 1–4**: Patient enters symptoms (Fever, Cough, 3 days); AI triage outputs educational guidance and recommends an Internal Medicine specialist.
   - **Step 5–7**: Patient filters local providers and books tomorrow's 11:00 AM slot with Dr. Rajesh Verma.
   - **Step 8–10**: Switch to Doctor role; Dr. Verma completes the consultation, enters vitals (BP 118/76, Temp 100.4°F), and issues a digital prescription with Augmentin 625 Duo, Dolo 650, and ORS.
   - **Step 11**: Switch to Patient role; prescription is securely accessible in the **Prescription Vault**.
   - **Step 12–14**: Patient clicks "Order Prescribed Medicines", chooses Sanjeevani Medicos, verifies the attached prescription, and places order.
   - **Step 15–16**: Switch to Pharmacy role; pharmacist inspects the order & attached prescription, approves it, and updates status to "Ready for Pickup".
   - **Step 17**: Switch to Patient role; patient views live updated status "Ready for Pickup". Complete cycle closed!

---

## 6. External Integrations Roadmap for Production

| Service | Demonstration Implementation | Production Integration Steps |
|---|---|---|
| **AI Assessment Engine** | Rule-based clinical triage engine adhering to WHO & ICMR primary health guidelines | Configure Gemini 1.5 Flash API key via secure backend proxy (`/api/ai/assess`) |
| **Authentication & Database** | Reactive React state with `localStorage` persistence | Connect Supabase / PostgreSQL with Row-Level Security (RLS) policies for HIPAA/DISHA compliance |
| **OCR Prescription Scanner** | Client-side simulated OCR with text extraction | Connect Google Cloud Vision API or Tesseract OCR worker |
| **Maps & Geolocation** | Distance calculation matrix for Bhopal, Sehore & Raisen | Connect Google Maps JavaScript API & Distance Matrix API |
| **Emergency SMS/IVR Dispatch** | One-click `tel:` protocol for 108/102/112 | Integrate Twilio or CDAC National Emergency Response Support System (ERSS) webhook |

---

## 7. Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Canvas Confetti
- **Build System**: Vite 5
- **Fonts**: Inter & Plus Jakarta Sans
- **State Management**: React Context with LocalStorage persistence & Cross-Role Synchronous Events
- **Responsive Design**: Mobile, Tablet, and Desktop optimized

---
*Built for the Anveshana Innovation Competition — Advancing SDG 3: Good Health and Well-being.*
