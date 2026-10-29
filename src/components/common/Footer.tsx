import React from 'react';
import { HeartPulse, ShieldCheck, Sparkles, Award } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 text-sm mt-16">
      {/* Top Banner: SDG 3 & Innovation Highlight */}
      <div className="border-b border-slate-800 bg-slate-950/70 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white text-base">
                Anveshana Innovation Project 2026
              </div>
              <div className="text-xs text-teal-400 font-medium">
                Targeting UN Sustainable Development Goal 3: Good Health and Well-being
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700 text-xs">
            <span className="text-teal-400 font-semibold">Primary Target:</span>
            <span>Rural & Semi-Urban Healthcare Access in Madhya Pradesh</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-extrabold text-xl">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span>Raah<span className="text-teal-400">saathi</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              “Your Companion on the Road to Better Health.”
              An integrated digital health access platform connecting AI symptom triage with verified local doctors, electronic prescriptions, pharmacy availability, maternal care, and emergency response.
            </p>
            <div className="flex items-center gap-2 text-xs text-teal-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Verified Healthcare Network</span>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Core Modules
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('assessment')}
                  className="hover:text-teal-400 transition-colors"
                >
                  AI Symptom Assessment
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('providers')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Verified Doctor Directory
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('medicines')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Medicine & Pharmacy Discovery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('prescriptions')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Prescription Vault & OCR
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('maternal-child')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Maternal & Child Healthcare (ANC)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('emergency')}
                  className="hover:text-rose-400 text-rose-300 transition-colors"
                >
                  Emergency Support 108
                </button>
              </li>
            </ul>
          </div>

          {/* Demonstration Dashboards */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Role Dashboards
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('patient-dashboard')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Patient Dashboard (Ananya Sharma)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('doctor-dashboard')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Doctor Portal (Dr. Rajesh Verma, MD)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('hospital-dashboard')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Hospital Dashboard (Bhopal Memorial CHC)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('pharmacy-dashboard')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Pharmacy Portal (Sanjeevani Medicos)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin-dashboard')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Health Directorate Admin Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Privacy & Responsible AI */}
          <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-400">
              <Sparkles className="w-4 h-4" />
              <span>Responsible AI & Medical Disclaimer</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Raahsaathi AI provides triage navigation guidance based on clinical algorithms. It does not provide definitive medical diagnoses, issue independent prescriptions, or substitute for professional medical care. In case of acute medical emergencies, immediately dial 108 or proceed to the nearest emergency department.
            </p>
            <p className="text-[10px] text-slate-500">
              Prototype developed for demonstration purposes under Anveshana Innovation guidelines.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Raahsaathi Healthcare Access Platform. Built for Anveshana Innovation Project.</p>
          <div className="flex items-center gap-4">
            <span>SDG 3: Good Health & Well-being</span>
            <span>•</span>
            <span>Bhopal & Sehore District Health Pilot</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
