import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  HeartPulse,
  Activity,
  Stethoscope,
  Pill,
  FileText,
  Baby,
  PhoneCall,
  LayoutDashboard,
  Bell,
  MapPin,
  Menu,
  X,
  UserCheck,
  Building2,
  Store,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const {
    currentUser,
    switchRole,
    selectedLocation,
    setSelectedLocation,
    notifications,
    markNotificationRead,
    triggerOneClickUrgentCare
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.isRead);

  const roles: { role: UserRole; label: string; icon: any; name: string }[] = [
    { role: 'patient', label: 'Patient', icon: UserCheck, name: 'Ananya Sharma' },
    { role: 'doctor', label: 'Doctor', icon: Stethoscope, name: 'Dr. Rajesh Verma' },
    { role: 'hospital', label: 'Hospital', icon: Building2, name: 'Bhopal CHC' },
    { role: 'pharmacy', label: 'Pharmacy', icon: Store, name: 'Sanjeevani Medicos' },
    { role: 'admin', label: 'Admin', icon: ShieldCheck, name: 'Directorate Admin' }
  ];

  const locations = [
    'Bhopal (All Zones)',
    'Bhopal - Arera Colony / MP Nagar',
    'Bhopal - Karond / Old City',
    'Sehore (Rural Block)',
    'Raisen (Rural Block)',
    'Indore (Central & Vijay Nagar)'
  ];

  const handleRoleChange = (role: UserRole) => {
    switchRole(role);
    if (role === 'patient') {
      onNavigate('patient-dashboard');
    } else if (role === 'doctor') {
      onNavigate('doctor-dashboard');
    } else if (role === 'hospital') {
      onNavigate('hospital-dashboard');
    } else if (role === 'pharmacy') {
      onNavigate('pharmacy-dashboard');
    } else if (role === 'admin') {
      onNavigate('admin-dashboard');
    }
  };

  const getDashboardPage = () => {
    switch (currentUser.role) {
      case 'doctor':
        return 'doctor-dashboard';
      case 'hospital':
        return 'hospital-dashboard';
      case 'pharmacy':
        return 'pharmacy-dashboard';
      case 'admin':
        return 'admin-dashboard';
      case 'patient':
      default:
        return 'patient-dashboard';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white text-xs px-4 py-1.5 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Portal Switcher & 24x7 Helpline */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-teal-400 font-semibold hidden md:inline-flex items-center gap-1.5 text-[11px]">
              <PhoneCall className="w-3 h-3 text-rose-400" />
              24x7 Emergency: 108
            </span>
            <div className="hidden md:block h-3 w-px bg-slate-700" />
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 text-[11px] font-medium hidden sm:inline">Active Portal:</span>
              <div className="flex items-center gap-1 bg-slate-800/90 p-0.5 rounded-lg border border-slate-700">
                {roles.map(({ role, label, icon: Icon, name }) => {
                  const isActive = currentUser.role === role;
                  return (
                    <button
                      key={role}
                      onClick={() => handleRoleChange(role)}
                      title={`Switch to ${name} (${label})`}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all ${
                        isActive
                          ? 'bg-teal-600 text-white shadow-xs font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right actions: Location Selector & 1-Click Priority Care */}
          <div className="flex items-center gap-2.5 flex-wrap ml-auto">
            {/* Location selector */}
            <div className="flex items-center gap-1 text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">
              <MapPin className="w-3.5 h-3.5 text-teal-400" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="bg-transparent text-white text-xs focus:outline-none cursor-pointer pr-1"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="bg-slate-900 text-white">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => triggerOneClickUrgentCare()}
              title="Activate instant valid consultation & medical support using your saved medical history"
              className="bg-rose-600 hover:bg-rose-500 text-white font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-xs transition-all whitespace-nowrap"
            >
              <Zap className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
              <span>1-Click Urgent Care</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 lg:gap-4 xl:gap-6">
          {/* Logo */}
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform shrink-0">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 whitespace-nowrap leading-none">
                  RAAH<span className="text-teal-600">SAATHI</span>
                </span>
                <span className="text-[9px] font-extrabold tracking-wider uppercase bg-teal-50 text-teal-800 px-1.5 py-0.5 rounded border border-teal-200 hidden sm:inline-block">
                  Healthcare
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden md:block whitespace-nowrap mt-1 leading-none">
                Your Companion on the Road to Better Health
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center bg-slate-50/90 px-1.5 py-1 rounded-xl border border-slate-200/90 shadow-xs shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                currentPage === 'home'
                  ? 'bg-teal-700 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              Home
            </button>

            {/* Separator line */}
            <div className="h-4 w-px bg-slate-300 mx-1 shrink-0" aria-hidden="true" />

            <button
              onClick={() => onNavigate('assessment')}
              className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors ${
                currentPage === 'assessment'
                  ? 'bg-teal-700 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <Activity className={`w-4 h-4 shrink-0 ${currentPage === 'assessment' ? 'text-teal-100' : 'text-teal-600'}`} />
              <span className="whitespace-nowrap">AI Assessment</span>
            </button>

            {/* Separator line */}
            <div className="h-4 w-px bg-slate-300 mx-1 shrink-0" aria-hidden="true" />

            <button
              onClick={() => onNavigate('providers')}
              className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors ${
                currentPage === 'providers'
                  ? 'bg-teal-700 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <Stethoscope className={`w-4 h-4 shrink-0 ${currentPage === 'providers' ? 'text-teal-100' : 'text-teal-600'}`} />
              <span className="whitespace-nowrap">Find a Doctor</span>
            </button>

            {/* Separator line */}
            <div className="h-4 w-px bg-slate-300 mx-1 shrink-0" aria-hidden="true" />

            <button
              onClick={() => onNavigate('medicines')}
              className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors ${
                currentPage === 'medicines'
                  ? 'bg-teal-700 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <Pill className={`w-4 h-4 shrink-0 ${currentPage === 'medicines' ? 'text-teal-100' : 'text-teal-600'}`} />
              <span className="whitespace-nowrap">Medicines</span>
            </button>

            {/* Separator line */}
            <div className="h-4 w-px bg-slate-300 mx-1 shrink-0" aria-hidden="true" />

            <button
              onClick={() => onNavigate('prescriptions')}
              className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors ${
                currentPage === 'prescriptions'
                  ? 'bg-teal-700 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <FileText className={`w-4 h-4 shrink-0 ${currentPage === 'prescriptions' ? 'text-teal-100' : 'text-teal-600'}`} />
              <span className="whitespace-nowrap">Prescriptions</span>
            </button>

            {/* Separator line */}
            <div className="h-4 w-px bg-slate-300 mx-1 shrink-0" aria-hidden="true" />

            <button
              onClick={() => onNavigate('maternal-child')}
              className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors ${
                currentPage === 'maternal-child'
                  ? 'bg-teal-700 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <Baby className={`w-4 h-4 shrink-0 ${currentPage === 'maternal-child' ? 'text-teal-100' : 'text-teal-600'}`} />
              <span className="whitespace-nowrap">Mother & Child</span>
            </button>

            {/* Separator line */}
            <div className="h-4 w-px bg-slate-300 mx-1 shrink-0" aria-hidden="true" />

            <button
              onClick={() => onNavigate('emergency')}
              className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-all ${
                currentPage === 'emergency'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-rose-600 hover:bg-rose-50'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
              </span>
              <PhoneCall className="w-4 h-4 shrink-0 animate-bounce" />
              <span className="whitespace-nowrap">Emergency 108</span>
            </button>
          </nav>

          {/* Right Header Controls: Notifications & Dashboard */}
          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-teal-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                    {unreadNotifs.length}
                  </span>
                )}
              </button>

              {/* Notification Popover */}
              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 p-3">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                    <span className="font-bold text-sm text-slate-900">
                      Notifications ({notifications.length})
                    </span>
                    <button
                      onClick={() => setNotifDropdownOpen(false)}
                      className="text-xs text-slate-400 hover:text-slate-700"
                    >
                      Close
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto space-y-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-500 py-3 text-center">No notifications</p>
                    ) : (
                      notifications.slice(0, 6).map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationRead(n.id);
                            if (n.linkToModule) onNavigate(n.linkToModule);
                            setNotifDropdownOpen(false);
                          }}
                          className={`p-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                            n.isRead ? 'bg-slate-50 text-slate-600' : 'bg-teal-50/70 border border-teal-100 text-slate-900 font-medium'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-teal-800">{n.title}</span>
                            <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                          </div>
                          <p className="line-clamp-2 text-slate-600">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Dashboard Link for current active role */}
            <button
              onClick={() => onNavigate(getDashboardPage())}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                currentPage === getDashboardPage()
                  ? 'bg-teal-800 text-white shadow-md'
                  : 'bg-teal-700 hover:bg-teal-800 text-white shadow-sm'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">
                {currentUser.role === 'patient'
                  ? 'My Dashboard'
                  : `${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} Portal`}
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-2 divide-y divide-slate-100 shadow-xl">
          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap block"
          >
            Home
          </button>
          <button
            onClick={() => {
              onNavigate('assessment');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 whitespace-nowrap"
          >
            <Activity className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="whitespace-nowrap">AI Symptom Assessment</span>
          </button>
          <button
            onClick={() => {
              onNavigate('providers');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 whitespace-nowrap"
          >
            <Stethoscope className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="whitespace-nowrap">Find a Doctor / Hospital</span>
          </button>
          <button
            onClick={() => {
              onNavigate('medicines');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 whitespace-nowrap"
          >
            <Pill className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="whitespace-nowrap">Medicines & Pharmacy Stock</span>
          </button>
          <button
            onClick={() => {
              onNavigate('prescriptions');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="whitespace-nowrap">Prescription Vault</span>
          </button>
          <button
            onClick={() => {
              onNavigate('maternal-child');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 whitespace-nowrap"
          >
            <Baby className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="whitespace-nowrap">Mother & Child Healthcare</span>
          </button>
          <button
            onClick={() => {
              onNavigate('emergency');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 whitespace-nowrap"
          >
            <PhoneCall className="w-4 h-4 shrink-0 text-rose-600" />
            <span className="whitespace-nowrap">Emergency 108 & Health Alerts</span>
          </button>
        </div>
      )}
    </header>
  );
};
