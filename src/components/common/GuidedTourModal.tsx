import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  X,
  Sparkles,
  CheckCircle2,
  Stethoscope,
  FileText,
  Pill,
  ShieldCheck,
  Building2,
  Activity
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface GuidedTourModalProps {
  onNavigate: (page: string) => void;
}

export const DEMO_STORY_STEPS = [
  {
    step: 1,
    title: '1. Patient Opens Raahsaathi',
    targetPage: 'home',
    role: 'patient',
    category: 'Landing & Discovery',
    icon: Compass,
    description: 'Patient lands on Raahsaathi, designed for Anveshana (SDG 3). The platform connects symptom assessment with verified local doctors and controlled medicine access in rural and urban Madhya Pradesh.',
    actionText: 'Go to Home Screen'
  },
  {
    step: 2,
    title: '2. Patient Enters Symptoms',
    targetPage: 'assessment',
    role: 'patient',
    category: 'AI Assessment',
    icon: Activity,
    description: 'Patient inputs age, duration (3 days), severity (moderate), symptoms like Fever, Cough, Weakness, and checks red-flag warning signs.',
    actionText: 'Open Symptom Assessment Form'
  },
  {
    step: 3,
    title: '3. System Displays AI Health Guidance',
    targetPage: 'assessment',
    role: 'patient',
    category: 'AI Assessment',
    icon: Sparkles,
    description: 'System analyzes symptom patterns and outputs educational explanations, urgency level (Moderate/Urgent), self-care hydration advice, and key questions to ask a doctor.',
    actionText: 'View AI Assessment Output'
  },
  {
    step: 4,
    title: '4. System Recommends Doctor Specialty',
    targetPage: 'assessment',
    role: 'patient',
    category: 'AI Assessment',
    icon: Stethoscope,
    description: 'AI triage recommends consulting an Internal Medicine / General Physician or Pulmonologist and matches nearby verified doctors in Bhopal/Sehore.',
    actionText: 'Check Recommended Doctor'
  },
  {
    step: 5,
    title: '5. Patient Searches Nearby Providers',
    targetPage: 'providers',
    role: 'patient',
    category: 'Verified Network',
    icon: Building2,
    description: 'Patient opens the Verified Healthcare Provider Directory, filtering by specialty, distance (Bhopal/Sehore), and consultation type (In-person, Video).',
    actionText: 'Explore Provider Directory'
  },
  {
    step: 6,
    title: '6. Patient Selects Verified Doctor',
    targetPage: 'providers',
    role: 'patient',
    category: 'Verified Network',
    icon: ShieldCheck,
    description: 'Patient selects Dr. Rajesh Verma, MD (Internal Medicine, MPMC/2010/88341 verified badge, affiliated with Bhopal Memorial CHC).',
    actionText: 'View Dr. Verma Profile'
  },
  {
    step: 7,
    title: '7. Patient Books Consultation',
    targetPage: 'providers',
    role: 'patient',
    category: 'Appointment Booking',
    icon: Stethoscope,
    description: 'Patient picks an in-person slot (Tomorrow at 11:00 AM) and submits the booking with symptoms pre-filled from the AI assessment.',
    actionText: 'Book Demonstration Appointment'
  },
  {
    step: 8,
    title: '8. Appointment Synced to Dashboards',
    targetPage: 'patient-dashboard',
    role: 'patient',
    category: 'Cross-Role Sync',
    icon: CheckCircle2,
    description: 'The appointment immediately appears in the Patient Dashboard, and simultaneously syncs to Dr. Rajesh Verma’s clinical queue.',
    actionText: 'View on Patient Dashboard'
  },
  {
    step: 9,
    title: '9. Doctor Starts Consultation',
    targetPage: 'doctor-dashboard',
    role: 'doctor',
    category: 'Clinical Consultation',
    icon: Stethoscope,
    description: 'Switch to Dr. Rajesh Verma (Doctor View). Review patient symptoms, enter clinical examination vitals (BP 118/76, Temp 100.4°F), and record diagnosis.',
    actionText: 'Switch to Doctor Dashboard'
  },
  {
    step: 10,
    title: '10. Doctor Issues Digital Prescription',
    targetPage: 'doctor-dashboard',
    role: 'doctor',
    category: 'Prescription Vault',
    icon: FileText,
    description: 'Dr. Verma generates a tamper-evident digital prescription with Augmentin 625 Duo, Dolo 650, Montair LC, and ORS with specific dosage frequencies.',
    actionText: 'Issue Digital Prescription'
  },
  {
    step: 11,
    title: '11. Prescription In Patient Vault',
    targetPage: 'prescriptions',
    role: 'patient',
    category: 'Prescription Vault',
    icon: FileText,
    description: 'Switch back to Patient view. Prescription RX-BPL-2024-8841 is now securely accessible in the Prescription Vault with full doctor credentials and QR/verification badge.',
    actionText: 'Open Prescription Vault'
  },
  {
    step: 12,
    title: '12. Search Prescribed Medicines',
    targetPage: 'medicines',
    role: 'patient',
    category: 'Medicine Discovery',
    icon: Pill,
    description: 'Patient clicks "Order Prescribed Medicines" or searches for Augmentin 625 & Dolo 650 in the catalog. Notice prescription check requirement!',
    actionText: 'Search Medicines'
  },
  {
    step: 13,
    title: '13. View Participating Pharmacies',
    targetPage: 'medicines',
    role: 'patient',
    category: 'Pharmacy Discovery',
    icon: Building2,
    description: 'Patient views Sanjeevani Medicos (1.2 km away, FDA verified) with reported in-stock quantities, unit pricing, and last inventory update.',
    actionText: 'Check Pharmacy Inventory'
  },
  {
    step: 14,
    title: '14. Patient Submits Medicine Order',
    targetPage: 'medicines',
    role: 'patient',
    category: 'Order Dispatch',
    icon: Pill,
    description: 'Patient attaches their verified prescription, selects Home Delivery, and places the order request to Sanjeevani Medicos.',
    actionText: 'Submit Order Request'
  },
  {
    step: 15,
    title: '15. Pharmacy Receives Order Request',
    targetPage: 'pharmacy-dashboard',
    role: 'pharmacy',
    category: 'Pharmacy Fulfillment',
    icon: Building2,
    description: 'Switch to Sanjeevani Medicos (Pharmacy View). Pharmacist inspects incoming order, reviews attached digital prescription, and accepts it.',
    actionText: 'Switch to Pharmacy Dashboard'
  },
  {
    step: 16,
    title: '16. Pharmacy Updates Order Status',
    targetPage: 'pharmacy-dashboard',
    role: 'pharmacy',
    category: 'Pharmacy Fulfillment',
    icon: CheckCircle2,
    description: 'Pharmacist marks order status from "Preparing" to "Ready for Pickup / Out for Delivery" with batch verification notes.',
    actionText: 'Update Order to Ready'
  },
  {
    step: 17,
    title: '17. Patient Tracks Completed Journey',
    targetPage: 'patient-dashboard',
    role: 'patient',
    category: 'Complete Cycle & Emergency',
    icon: CheckCircle2,
    description: 'Patient sees live status updated to "Ready for Pickup". Journey complete: Symptom → AI Guidance → Doctor Consultation → Prescription → Pharmacy Fulfillment!',
    actionText: 'Return to Patient Dashboard'
  }
];

export const GuidedTourModal: React.FC<GuidedTourModalProps> = ({ onNavigate }) => {
  const {
    guidedStep,
    setGuidedStep,
    showGuidedTour,
    setShowGuidedTour,
    switchRole
  } = useApp();

  if (!showGuidedTour) return null;

  const currentStepData = DEMO_STORY_STEPS.find((s) => s.step === guidedStep) || DEMO_STORY_STEPS[0];
  const StepIcon = currentStepData.icon;

  const handleStepJump = (stepNum: number) => {
    const s = DEMO_STORY_STEPS.find((st) => st.step === stepNum);
    if (s) {
      setGuidedStep(stepNum);
      switchRole(s.role as any);
      onNavigate(s.targetPage);
      if (stepNum === 17) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const nextStep = () => {
    if (guidedStep < DEMO_STORY_STEPS.length) {
      handleStepJump(guidedStep + 1);
    }
  };

  const prevStep = () => {
    if (guidedStep > 1) {
      handleStepJump(guidedStep - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-teal-900 p-6 text-white flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/30 flex items-center justify-center text-teal-200 border border-teal-400/30">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wider font-semibold bg-teal-600/60 text-teal-100 px-2.5 py-0.5 rounded-full border border-teal-400/30">
                  Anveshana Innovation Scenario
                </span>
                <span className="text-xs text-teal-200">SDG 3 Health</span>
              </div>
              <h2 className="text-xl font-bold mt-1">Raahsaathi 17-Step Master Demonstration</h2>
            </div>
          </div>
          <button
            onClick={() => setShowGuidedTour(false)}
            className="text-teal-200 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-slate-100 px-6 py-2 border-b border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div className="font-semibold text-teal-800">
            Step {guidedStep} of {DEMO_STORY_STEPS.length}
          </div>
          <div className="flex-1 max-w-xs mx-4 bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-teal-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${(guidedStep / DEMO_STORY_STEPS.length) * 100}%` }}
            />
          </div>
          <div className="text-slate-500">{Math.round((guidedStep / DEMO_STORY_STEPS.length) * 100)}% Completed</div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center border border-teal-200">
              <StepIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                {currentStepData.category} • Acting as: <span className="font-bold underline">{currentStepData.role.toUpperCase()}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{currentStepData.title}</h3>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 leading-relaxed text-sm">
            {currentStepData.description}
          </div>

          <div className="border border-teal-100 bg-teal-50/50 rounded-xl p-4 flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-teal-900">Recommended Action for this step:</div>
              <div className="text-sm font-semibold text-teal-800">{currentStepData.actionText}</div>
            </div>
            <button
              onClick={() => {
                handleStepJump(guidedStep);
                setShowGuidedTour(false);
              }}
              className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-sm font-semibold flex items-center gap-2 shadow-sm transition-all"
            >
              Take Me to Screen <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Step Matrix */}
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              All 17 Innovation Journey Milestones
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {DEMO_STORY_STEPS.map((s) => {
                const isCurrent = s.step === guidedStep;
                const isPassed = s.step < guidedStep;
                return (
                  <button
                    key={s.step}
                    onClick={() => handleStepJump(s.step)}
                    className={`py-2 px-1 text-xs rounded-lg font-medium border transition-all text-center ${
                      isCurrent
                        ? 'bg-teal-700 text-white border-teal-700 shadow-sm font-bold scale-105'
                        : isPassed
                        ? 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    Step {s.step}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={prevStep}
            disabled={guidedStep === 1}
            className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 transition-colors ${
              guidedStep === 1
                ? 'text-slate-400 cursor-not-allowed'
                : 'text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> Previous Step
          </button>

          <button
            onClick={() => setShowGuidedTour(false)}
            className="text-xs text-slate-500 hover:text-slate-700 underline"
          >
            Close & Explore Freely
          </button>

          <button
            onClick={nextStep}
            disabled={guidedStep === DEMO_STORY_STEPS.length}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-colors ${
              guidedStep === DEMO_STORY_STEPS.length
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-teal-700 text-white hover:bg-teal-800 shadow-sm'
            }`}
          >
            Next Step <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
