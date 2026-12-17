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
  Zap,
  ChevronDown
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

  const navItems = [
    { id: 'home', label: 'Home', mobileLabel: 'Home' },
    { id: 'assessment', label: 'AI Assessment', mobileLabel: 'AI Symptom Assessment', icon: Activity },
    { id: 'providers', label: 'Find a Doctor', mobileLabel: 'Find a Doctor / Hospital', icon: Stethoscope },
    { id: 'medicines', label: 'Medicines', mobileLabel: 'Medicines & Pharmacy Stock', icon: Pill },
    { id: 'prescriptions', label: 'Prescriptions', mobileLabel: 'Prescription Vault', icon: FileText },
    { id: 'maternal-child', label: 'Mother & Child', mobileLabel: 'Mother & Child Healthcare', icon: Baby },
    { id: 'emergency', label: 'Emergency 108', mobileLabel: 'Emergency 108 & Health Alerts', icon: PhoneCall, isEmergency: true }
  ];

  const dashboardLabel =
    currentUser.role === 'patient'
      ? 'My Dashboard'
      : `${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} Portal`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          {/* Portal Switcher & 24x7 Helpline */}
          <div className="flex items-center gap-3 flex-wrap min-w-0">
            <span className="text-teal-400 font-semibold hidden md:inline-flex items-center gap-1.5 text-[11px] whitespace-nowrap">
              <PhoneCall className="w-3 h-3 text-rose-400" />
              24x7 Emergency: 108
            </span>
            <div className="hidden md:block h-3 w-px bg-slate-700" />
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-slate-400 text-[11px] font-medium hidden sm:inline whitespace-nowrap">Active Portal:</span>
              <div className="flex items-center gap-1 bg-slate-800/90 p-0.5 rounded-lg border border-slate-700">
                {roles.map(({ role, label, icon: Icon, name }) => {
                  const isActive = currentUser.role === role;
                  return (
                    <button
                      key={role}
                      onClick={() => handleRoleChange(role)}
                      title={`Switch to ${name} (${label})`}
                      className={`px-2 sm:px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all whitespace-nowrap ${
                        isActive
                          ? 'bg-teal-600 text-white shadow-sm font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right actions: Location Selector & 1-Click Priority Care */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap ml-auto min-w-0">
            {/* Location selector */}
            <div className="relative flex items-center gap-1 text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700 min-w-0 max-w-[175px] sm:max-w-none">
              <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                aria-label="Select location"
                className="appearance-none bg-transparent text-white text-xs focus:outline-none cursor-pointer pr-4 min-w-0 truncate"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="bg-slate-900 text-white">
                    {loc}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 pointer-events-none -ml-3.5 shrink-0" />
            </div>

            <button
              onClick={() => triggerOneClickUrgentCare()}
              title="Activate instant valid consultation & medical support using your saved medical history"
              className="bg-rose-600 hover:bg-rose-500 text-white font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-sm transition-all whitespace-nowrap shrink-0"
            >
              <Zap className="w-3.5 h-3.5 text-amber-200 animate-pulse shrink-0" />
              <span>1-Click Urgent Care</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 xl:gap-4">
          {/* Logo */}
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform shrink-0">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900 whitespace-nowrap leading-none">
                  MEDI<span className="text-teal-600">EASE</span>
                </span>
                <span className="text-[9px] font-extrabold tracking-wider uppercase bg-teal-50 text-teal-800 px-1.5 py-0.5 rounded border border-teal-200 hidden sm:inline-block xl:hidden">
                  Healthcare
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden md:block xl:hidden whitespace-nowrap mt-1 leading-none">
                Your Companion on the Road to Better Health
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex flex-1 items-center justify-center gap-1 min-w-0"
          >
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[13px] whitespace-nowrap transition-colors inline-flex items-center gap-1.5 ${
                    item.isEmergency
                      ? isActive
                        ? 'bg-rose-600 text-white font-semibold shadow-sm'
                        : 'text-rose-600 font-semibold hover:bg-rose-50'
                      : isActive
                        ? 'bg-teal-700 text-white font-semibold shadow-sm'
                        : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  {item.isEmergency && (
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span
                        className={`relative inline-flex rounded-full h-2 w-2 ${
                          isActive ? 'bg-white' : 'bg-rose-600'
                        }`}
                      ></span>
                    </span>
                  )}
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Header Controls: Notifications & Dashboard */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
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
                <div className="absolute -right-20 sm:right-0 mt-2 w-[min(22rem,calc(100vw-1.5rem))] sm:w-96 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 p-3">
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
              title={dashboardLabel}
              className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all ${
                currentPage === getDashboardPage()
                  ? 'bg-teal-800 text-white shadow-md ring-2 ring-teal-500/30'
                  : 'bg-teal-700 hover:bg-teal-800 text-white shadow-sm'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{dashboardLabel}</span>
            </button>

            {/* Mobile / Tablet menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 shrink-0"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 py-2 space-y-1 shadow-xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
                  item.isEmergency
                    ? isActive
                      ? 'bg-rose-600 text-white font-semibold'
                      : 'font-semibold text-rose-600 hover:bg-rose-50'
                    : isActive
                      ? 'bg-teal-50 text-teal-800 font-semibold'
                      : 'font-medium text-slate-700 hover:bg-slate-50'
                }`}
              >
                {Icon && (
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      item.isEmergency
                        ? isActive
                          ? 'text-white'
                          : 'text-rose-600'
                        : 'text-teal-600'
                    }`}
                  />
                )}
                <span className="whitespace-nowrap">{item.mobileLabel}</span>
              </button>
            );
          })}
          <button
            onClick={() => {
              onNavigate(getDashboardPage());
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 whitespace-nowrap border-t border-slate-100 mt-1 pt-3 sm:hidden ${
              currentPage === getDashboardPage()
                ? 'bg-teal-50 text-teal-800'
                : 'text-teal-700 hover:bg-teal-50/60'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0 text-teal-600" />
            <span className="whitespace-nowrap">{dashboardLabel}</span>
          </button>
        </div>
      )}
    </header>
  );
};
