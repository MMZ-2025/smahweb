import React, { useState } from 'react';
import { Calendar, Clock, MapPin, ClipboardList, CheckCircle2, ShieldCheck, Mail, AlertTriangle } from 'lucide-react';
import { translations } from '../translations';
import { Appointment } from '../types';

interface BookingSystemProps {
  language: 'en' | 'es' | 'fr';
  theme: string;
  onAddNotification: (title: string, message: string, type: 'inquiry' | 'order' | 'booking' | 'system' | 'security') => void;
  onSubmitBooking: (bookingPayload: any) => Promise<boolean>;
}

export default function BookingSystem({
  language,
  theme,
  onAddNotification,
  onSubmitBooking
}: BookingSystemProps) {
  const t = translations[language];
  const isDark = theme.includes('dark') || theme === 'neon-sunset';

  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [targetDate, setTargetDate] = useState('2026-06-15');
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 11:00 AM');
  const [optionalNotes, setOptionalNotes] = useState('');
  const [fiverrRedirect, setFiverrRedirect] = useState(true);
  const [fiverrUsername, setFiverrUsername] = useState('');
  
  // Custom checklist items Completed
  const [checklist, setChecklist] = useState([
    { id: 1, label: 'Formulate Business Color Scheme & Logo Assets (SVG/PNG)', checked: false },
    { id: 2, label: 'Draft Core Page Titles & Services Copy text', checked: false },
    { id: 3, label: 'Prepare domain registrar credentials (or request smah Domain help)', checked: false },
    { id: 4, label: 'Register Active Fiverr Client Profile to sync deliverables', checked: false }
  ]);

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<Appointment | null>(null);

  const toggleChecklist = (id: number) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
    onAddNotification("Onboarding Goal Updated", "Onboarding tracker adjusted successfully.", "system");
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingEmail || !targetDate || !timeSlot) return;
    setBookingLoading(true);
    try {
      const payload = {
        clientName: bookingName,
        clientEmail: bookingEmail,
        businessName: businessType,
        date: targetDate,
        timeSlot,
        notes: optionalNotes,
        fiverrOrderToggle: fiverrRedirect,
        fiverrUsername: fiverrUsername || undefined
      };

      const success = await onSubmitBooking(payload);
      if (success) {
        const mockBooking: Appointment = {
          id: `appt-${Date.now()}`,
          clientName: bookingName,
          clientEmail: bookingEmail,
          businessName: businessType,
          date: targetDate,
          timeSlot,
          notes: optionalNotes,
          fiverrOrderToggle: fiverrRedirect,
          fiverrUsername: fiverrUsername || undefined,
          status: 'pending',
          createdAt: new Date().toISOString()
        };
        setBookingSuccess(mockBooking);
        onAddNotification(
          "Consultation Scheduled",
          `onboarding booked for ${bookingName} on ${targetDate}. Details tracked in admin console.`,
          "booking"
        );
      }
    } finally {
      setBookingLoading(false);
    }
  };

  const timeSlotsList = [
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:30 AM - 12:30 PM',
    '02:00 PM - 03:00 PM',
    '03:30 PM - 04:30 PM',
    '05:00 PM - 06:00 PM'
  ];

  return (
    <div className="font-sans px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 space-y-12" id="booking-root">
      
      {/* Intro section */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          SmahWeb <span className="text-teal-600 dark:text-teal-400">Onboarding &amp; Appointments</span>
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          {t.bookSubtitle} Submit appointment slots and follow Smah’s verified checklist to hit the ground running with zero downtime!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Onboarding Checklist (5 Columns Column) */}
        <div className={`lg:col-span-5 p-6 rounded-2xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
        } space-y-6`}>
          <div>
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-teal-500 dark:text-teal-400 font-mono flex items-center gap-2">
              <ClipboardList className="w-4 h-4" />
              <span>Project Intake Checklists</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Prepare these items before our strategy call to fast-track your visual landing page layout.
            </p>
          </div>

          <div className="space-y-3.5">
            {checklist.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleChecklist(item.id)}
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-colors ${
                  item.checked
                    ? isDark 
                      ? 'bg-teal-950/20 border-teal-800 text-slate-300' 
                      : 'bg-teal-50 border-teal-100 text-slate-700'
                    : isDark
                      ? 'bg-slate-900 border-slate-850 hover:bg-slate-850 text-slate-400'
                      : 'bg-white border-slate-200 hover:bg-slate-100/50 text-slate-600'
                }`}
              >
                <div className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center shrink-0 ${
                  item.checked ? 'bg-teal-600 border-teal-500 text-white' : 'border-slate-300 dark:border-slate-700'
                }`}>
                  {item.checked && <CheckCircle2 className="w-3 h-3 text-white fill-current" />}
                </div>
                <span className="text-[11px] leading-relaxed font-semibold">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3 bg-teal-500/5 rounded-xl border border-teal-500/10 text-[10px] text-slate-500 leading-normal">
            * 94% of small businesses who completed Smah’s onboarding checklist before their consultation launched their custom WooCommerce store within 7 business days!
          </div>
        </div>

        {/* Appointment Scheduler (7 Columns Column) */}
        <div className={`lg:col-span-7 p-6 sm:p-8 rounded-2xl border ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        } shadow-sm space-y-6`}>
          
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              {t.bookTitle}
            </h3>
            <p className="text-xs text-slate-500">
              Pick your target calendar day and hourly slot. All records are logged securely.
            </p>
          </div>

          {bookingSuccess ? (
            <div className="p-6 rounded-xl border bg-teal-50 border-teal-200 dark:bg-teal-950/20 dark:border-teal-900 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-teal-600 text-white flex items-center justify-center mx-auto shadow-md">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-teal-600 dark:text-teal-400 uppercase font-bold">Slot locked</span>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white mt-1">Consultation Booked Successfully!</h4>
              </div>
              
              <div className="text-left text-xs font-mono p-4 rounded-xl bg-white dark:bg-slate-950 space-y-2 border">
                <div>Client: <strong>{bookingSuccess.clientName}</strong></div>
                <div>Date Target: <strong>{bookingSuccess.date}</strong></div>
                <div>Selected Hour: <strong>{bookingSuccess.timeSlot}</strong></div>
                <div>Fiverr Order Sync: <strong className="text-teal-600">{bookingSuccess.fiverrOrderToggle ? 'ENABLED' : 'OFFLINE'}</strong></div>
                {bookingSuccess.fiverrUsername && <div>Fiverr Account: <strong>@{bookingSuccess.fiverrUsername}</strong></div>}
              </div>

              <p className="text-xs text-slate-500">
                You will receive a calendar invite at **{bookingSuccess.clientEmail}** within 2 hours. Please complete your onboarding checklist!
              </p>

              <button
                onClick={() => setBookingSuccess(null)}
                id="reset-booking-btn"
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs cursor-pointer"
              >
                Book another slot
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">{t.bookName} *</label>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="e.g. Mitchell Ortiz"
                    id="booking-name"
                    className={`w-full px-3 py-1.5 text-xs rounded-lg outline-none border ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200 focus:border-teal-500' : 'bg-slate-50 border-slate-200 focus:bg-white'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">{t.bookEmail} *</label>
                  <input
                    type="email"
                    required
                    value={bookingEmail}
                    onChange={(e) => setBookingEmail(e.target.value)}
                    placeholder="e.g. mitchell@dailygrind.coffee"
                    id="booking-email"
                    className={`w-full px-3 py-1.5 text-xs rounded-lg outline-none border ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200 focus:border-teal-500' : 'bg-slate-50 border-slate-200 focus:bg-white'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">{t.bookCompany}</label>
                  <input
                    type="text"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    placeholder="e.g. Coffee shop, gym"
                    id="booking-type"
                    className={`w-full px-3 py-1.5 text-xs rounded-lg outline-none border ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200 focus:border-teal-500' : 'bg-slate-50 border-slate-200 focus:bg-white'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">{t.bookDate} *</label>
                  <input
                    type="date"
                    required
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    id="booking-date"
                    className={`w-full px-3 py-1.5 text-xs rounded-lg outline-none border ${
                      isDark ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">{t.bookTime} *</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    id="booking-timeslot"
                    className={`w-full px-3 py-1.5 text-xs rounded-lg outline-none border ${
                      isDark ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {timeSlotsList.map((slot, idx) => (
                      <option key={idx} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">{t.bookNotes}</label>
                <textarea
                  rows={2}
                  value={optionalNotes}
                  onChange={(e) => setOptionalNotes(e.target.value)}
                  placeholder="Outline any special visual demands, competitors, Shopify store link..."
                  id="booking-notes"
                  className={`w-full px-3 py-1.5 text-xs rounded-lg outline-none border resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200 focus:border-teal-500' : 'bg-slate-50 border-slate-200 focus:bg-white'
                  }`}
                />
              </div>

              {/* Fiverr Link onboarding toggle */}
              <div className="p-3.5 rounded-lg border border-teal-500/10 bg-teal-500/5 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[11px] font-bold text-slate-900 dark:text-teal-400">
                      Sync with Fiverr Account Onboarding
                    </h4>
                    <p className="text-[9px] text-slate-500">
                      If active, our Fiverr API will draft custom design proposals on Fiverr on your behalf.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={fiverrRedirect}
                    onChange={(e) => setFiverrRedirect(e.target.checked)}
                    id="booking-fiverr-link"
                    className="w-4 h-4 rounded text-teal-600 cursor-pointer"
                  />
                </div>
                {fiverrRedirect && (
                  <input
                    type="text"
                    required
                    value={fiverrUsername}
                    onChange={(e) => setFiverrUsername(e.target.value)}
                    placeholder="Enter your Fiverr handle (e.g. sarah_cafe_m)"
                    id="booking-fiverr-user"
                    className={`w-full px-3 py-1 text-xs rounded border outline-none ${
                      isDark ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-white border-slate-200'
                    }`}
                  />
                )}
              </div>

              <button
                type="submit"
                id="booking-payload-submit"
                disabled={bookingLoading}
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-95 transition-transform"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{bookingLoading ? 'Securing slot...' : t.bookSubmit}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
