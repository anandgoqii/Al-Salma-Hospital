/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Heart, Activity, Thermometer, Info, Check, ShieldCheck, 
  Wifi, Battery, RefreshCw, Sparkles, Clock, MapPin, 
  User, CheckCircle2, ChevronRight, ChevronLeft, Calendar, 
  UserCheck, ArrowRight, ArrowLeft, Users, FileText, LayoutList, Key, Settings2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { ScreenId, PatientInfo, LepuDeviceState, VitalsMeasurement } from './types';
import { translations } from './localization/translations';
import { 
  HospitalHeaderBar, 
  MedicalMetricCard, 
  DeviceConnectionCard, 
  ECGWaveform, 
  PulseAnimation, 
  CircularProgressRing, 
  MedicalInstructionCard, 
  DeviceAnimationPanel, 
  HealthSummaryCard 
} from './components/MedicalComponents';
import { TabletKioskFrame } from './components/TabletKioskFrame';
import { DeviceSimulationPanel } from './components/DeviceSimulationPanel';

// Default values to instantiate
const initialPatient: PatientInfo = {
  nationalId: '1092837424',
  appointmentId: 'APT-2026-9',
  nameEn: 'Mohammed Al-Shehri',
  nameAr: 'محمد الشهري',
  doctorEn: 'Dr. Ahmad Al-Qahtani',
  doctorAr: 'د. أحمد القحطاني',
  departmentEn: 'Cardiology Clinic',
  departmentAr: 'عيادة أمراض القلب والأوعية الدموية',
  timeSlot: '10:30 AM'
};

const initialVitals: VitalsMeasurement = {
  temperature: 36.8,
  bpSys: 118,
  bpDia: 78,
  bpPulse: 74,
  spo2: 98,
  spo2Pulse: 76,
  ecgHeartRate: 72,
  ecgRhythmEn: 'Normal Sinus Rhythm',
  ecgRhythmAr: 'إيقاع جيب فسيولوجي سليم',
  weight: 74.6,
  bmi: 24.2,
  bodyFat: 18.0,
  muscleMass: 58.2,
  bodyWater: 60.5
};

const initialDeviceState: LepuDeviceState = {
  isBluetoothPaired: true,
  connectionStatus: 'connected',
  batteryLevel: 98,
  signalQuality: 92,
  activeMode: 'idle'
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('SPLASH');
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  
  // Simulated patient details customizable on screen 3
  const [patient, setPatient] = useState<PatientInfo>(initialPatient);
  const [inputNationalId, setInputNationalId] = useState('');
  const [inputApptId, setInputApptId] = useState('');
  const [patientIdError, setPatientIdError] = useState('');

  // Hardware states
  const [deviceState, setDeviceState] = useState<LepuDeviceState>(initialDeviceState);
  const [vitals, setVitals] = useState<VitalsMeasurement>(initialVitals);
  
  // OTP Verification
  const [otpCode, setOtpCode] = useState<string[]>(['', '', '', '', '', '']);
  const [otpIndex, setOtpIndex] = useState<number>(0);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [otpSuccess, setOtpSuccess] = useState(false);
  const [otpErrorFlag, setOtpErrorFlag] = useState(false);

  // Measurement automation states
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(8);
  const [progress, setProgress] = useState(0);
  const [activeEcgTab, setActiveEcgTab] = useState<'palm' | 'chest' | 'leg'>('palm');

  // Interactive developer settings drawer status
  const [showDevPanel, setShowDevPanel] = useState(false);

  // Core instruction set localization helper
  const t = translations[lang];
  const isRtl = lang === 'ar';

  // Screen flow array for sequential navigation
  const screenSequence: ScreenId[] = [
    'SPLASH',
    'LANG_SELECT',
    'PATIENT_ID',
    'OTP_VERIFY',
    'WELCOME',
    'HOW_IT_WORKS',
    'TEMPERATURE',
    'BLOOD_PRESSURE',
    'SPO2',
    'ECG',
    'BODY_COMPOSITION',
    'DATA_SYNC',
    'SUCCESS',
    'THANK_YOU'
  ];

  const currentStepNum = screenSequence.indexOf(activeScreen) + 1;

  const handleNext = () => {
    const currentIndex = screenSequence.indexOf(activeScreen);
    if (currentIndex < screenSequence.length - 1) {
      const nextScreen = screenSequence[currentIndex + 1];
      setActiveScreen(nextScreen);
    }
  };

  const handleBack = () => {
    const currentIndex = screenSequence.indexOf(activeScreen);
    if (currentIndex > 0) {
      setActiveScreen(screenSequence[currentIndex - 1]);
    }
  };

  // Auto transition Splash to Language Selection after 3s
  useEffect(() => {
    if (activeScreen === 'SPLASH') {
      const timer = setTimeout(() => {
        setActiveScreen('LANG_SELECT');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [activeScreen]);

  // Auto transition Thank You screen back to Splash after 10s
  useEffect(() => {
    if (activeScreen === 'THANK_YOU') {
      const timer = setTimeout(() => {
        // Reset states
        setActiveScreen('SPLASH');
        setInputNationalId('');
        setInputApptId('');
        setOtpCode(['', '', '', '', '', '']);
        setOtpIndex(0);
        setOtpSuccess(false);
        setPatient(initialPatient);
        // Reset device metrics to nominal random variations
        setVitals({
          ...initialVitals,
          temperature: +(36.4 + Math.random() * 0.6).toFixed(1),
          bpSys: Math.floor(115 + Math.random() * 10),
          bpDia: Math.floor(75 + Math.random() * 8),
          weight: +(70 + Math.random() * 12).toFixed(1)
        });
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [activeScreen]);

  // Handle measurement timers automatically when user hits a vital screen
  useEffect(() => {
    let intervalId: any;
    
    // Measurement durations: 8s for Temp/BP/SpO2/Scale, 30s for ECG
    const isEcg = activeScreen === 'ECG';
    const measureDuration = isEcg ? 30 : 8;

    const medicalActiveScreens: ScreenId[] = [
      'TEMPERATURE',
      'BLOOD_PRESSURE',
      'SPO2',
      'ECG',
      'BODY_COMPOSITION'
    ];

    if (medicalActiveScreens.includes(activeScreen)) {
      setIsMeasuring(true);
      setSecondsRemaining(measureDuration);
      setProgress(0);

      // Map device state mode
      let mode: 'idle' | 'temp' | 'bp' | 'spo2' | 'ecg' | 'scale' = 'idle';
      if (activeScreen === 'TEMPERATURE') mode = 'temp';
      if (activeScreen === 'BLOOD_PRESSURE') mode = 'bp';
      if (activeScreen === 'SPO2') mode = 'spo2';
      if (activeScreen === 'ECG') mode = 'ecg';
      if (activeScreen === 'BODY_COMPOSITION') mode = 'scale';
      
      setDeviceState(prev => ({ ...prev, activeMode: mode }));

      // Run countdown clock
      let currentSec = measureDuration;
      intervalId = setInterval(() => {
        currentSec -= 1;
        setSecondsRemaining(currentSec);
        
        const completedPct = Math.floor(((measureDuration - currentSec) / measureDuration) * 100);
        setProgress(completedPct);

        // Add subtle sensor fluctuation as we measure live
        setVitals(prev => {
          if (activeScreen === 'TEMPERATURE') {
            return { ...prev, temperature: +(36.7 + (measureDuration - currentSec) * 0.04).toFixed(1) };
          }
          if (activeScreen === 'BLOOD_PRESSURE') {
            // simulate blood pressure pressure cuff variations
            return {
              ...prev,
              bpSys: Math.round(110 + (measureDuration - currentSec) * 1.1),
              bpDia: Math.round(72 + (measureDuration - currentSec) * 0.8)
            };
          }
          if (activeScreen === 'SPO2') {
            return { ...prev, spo2: Math.min(100, 96 + Math.round((measureDuration - currentSec) / 4)) };
          }
          if (activeScreen === 'ECG') {
            return { ...prev, ecgHeartRate: 70 + Math.floor(Math.sin(currentSec) * 3) };
          }
          if (activeScreen === 'BODY_COMPOSITION') {
            return { ...prev, weight: +(72.1 + (measureDuration - currentSec) * 0.31).toFixed(1) };
          }
          return prev;
        });

        if (currentSec <= 0) {
          clearInterval(intervalId);
          setIsMeasuring(false);
          setProgress(100);
          
          // Re-stabilize parameters to clinical-perfect normal values on success lock
          setVitals(prev => {
            if (activeScreen === 'TEMPERATURE') return { ...prev, temperature: 36.8 };
            if (activeScreen === 'BLOOD_PRESSURE') return { ...prev, bpSys: 118, bpDia: 78, bpPulse: 74 };
            if (activeScreen === 'SPO2') return { ...prev, spo2: 98, spo2Pulse: 76 };
            if (activeScreen === 'ECG') return { ...prev, ecgHeartRate: 72 };
            if (activeScreen === 'BODY_COMPOSITION') {
              const weight = 74.6;
              const bmi = 24.2;
              return { ...prev, weight, bmi, bodyFat: 18.0, muscleMass: 58.2 };
            }
            return prev;
          });

          // Delay slightly so patient can look at success, then trigger auto transition
          setTimeout(() => {
            handleNext();
          }, 1500);
        }
      }, 1000);
    } else {
      setIsMeasuring(false);
      setProgress(0);
      setDeviceState(prev => ({ ...prev, activeMode: 'idle' }));
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [activeScreen]);

  // Data Sync animation sequences
  useEffect(() => {
    if (activeScreen === 'DATA_SYNC') {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              handleNext();
            }, 1000);
            return 100;
          }
          return prev + 4;
        });
      }, 120);
      return () => clearInterval(interval);
    }
  }, [activeScreen]);

  // Custom numeric keyboard typing helper
  const handleNumClick = (digit: string) => {
    if (activeScreen === 'PATIENT_ID') {
      setInputNationalId(prev => (prev.length < 12 ? prev + digit : prev));
      setPatientIdError('');
    } else if (activeScreen === 'OTP_VERIFY') {
      if (otpIndex < 6) {
        const nextOtp = [...otpCode];
        nextOtp[otpIndex] = digit;
        setOtpCode(nextOtp);
        setOtpIndex(otpIndex + 1);
        setOtpErrorFlag(false);
      }
    }
  };

  const handleBackspace = () => {
    if (activeScreen === 'PATIENT_ID') {
      setInputNationalId(prev => prev.slice(0, -1));
    } else if (activeScreen === 'OTP_VERIFY') {
      if (otpIndex > 0) {
        const nextOtp = [...otpCode];
        nextOtp[otpIndex - 1] = '';
        setOtpCode(nextOtp);
        setOtpIndex(otpIndex - 1);
      }
    }
  };

  const handleClear = () => {
    if (activeScreen === 'PATIENT_ID') {
      setInputNationalId('');
    } else if (activeScreen === 'OTP_VERIFY') {
      setOtpCode(['', '', '', '', '', '']);
      setOtpIndex(0);
    }
  };

  // Submit patient Iqama ID and retrieve fake patient name dynamically
  const submitPatientId = () => {
    if (!inputNationalId) {
      setPatientIdError(t.patientId.errorRequired);
      return;
    }
    // Bind specific Iqama ID prefix to specific names for testing fun
    if (inputNationalId.startsWith('1')) {
      setPatient({
        ...initialPatient,
        nationalId: inputNationalId,
        appointmentId: inputApptId || 'APT-2026-9',
        nameEn: 'Hamed Al-Ghamdi',
        nameAr: 'حامد الغامدي',
        doctorEn: 'Dr. Faisal Al-Harbi',
        doctorAr: 'د. فيصل الحربي',
        departmentEn: 'Internal Medicine Unit',
        departmentAr: 'قسم الباطنية العامة'
      });
    } else if (inputNationalId.startsWith('2')) {
      setPatient({
        ...initialPatient,
        nationalId: inputNationalId,
        appointmentId: inputApptId || 'APT-2026-11',
        nameEn: 'Lulua Bint Bandar',
        nameAr: 'لولوة بنت بندر',
        doctorEn: 'Dr. Sarah Sulaiman',
        doctorAr: 'د. سارة سليمان',
        departmentEn: 'Endocrinology and Diabetes Clinic',
        departmentAr: 'عيادة الغدد الصماء والسكري'
      });
    } else {
      setPatient({
        ...initialPatient,
        nationalId: inputNationalId,
        appointmentId: inputApptId || 'APT-2026-9'
      });
    }
    handleNext();
  };

  // Submit OTP box code
  const submitOtpVerify = () => {
    const codeString = otpCode.join('');
    if (codeString.length < 6) {
      setOtpErrorFlag(true);
      return;
    }

    setOtpVerifying(true);
    setOtpErrorFlag(false);

    setTimeout(() => {
      setOtpVerifying(false);
      setOtpSuccess(true);
      setTimeout(() => {
        handleNext();
      }, 1000);
    }, 1800);
  };

  // Force simulation metrics for testing from panel
  const handleDeviceStateUpdate = (updater: Partial<LepuDeviceState>) => {
    setDeviceState(prev => ({ ...prev, ...updater }));
  };

  const handleVitalsUpdate = (updater: Partial<VitalsMeasurement>) => {
    setVitals(prev => ({ ...prev, ...updater }));
  };

  return (
    <TabletKioskFrame lang={lang}>
      
      {/* 1. App Header */}
      <HospitalHeaderBar
        currentLang={lang}
        onLanguageChange={(newLang) => {
          setLang(newLang);
          document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
        }}
        deviceState={deviceState}
        screenTitle={t[activeScreen]?.title || ''}
        screenSubtitle={t[activeScreen]?.subtitle || ''}
      />

      {/* Main Screen grid with Split layouts for active states */}
      <main className="flex-1 overflow-hidden relative flex flex-col min-h-0 bg-[#FAFAFA]" id="main-content-layout">
        
        {/* Progress bar representing Kiosk Wizard Flow */}
        <div className="w-full bg-slate-100 h-1.5 flex" id="kiosk-progress-rail">
          {screenSequence.map((stepId, index) => (
            <div
              key={stepId}
              className={`h-full flex-1 transition-all duration-350 ${
                index < currentStepNum 
                  ? 'bg-[#0F8B8D]' 
                  : index === currentStepNum 
                    ? 'bg-[#3A86FF]'
                    : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        {/* Dynamic Frame Inner Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 flex flex-col min-h-0">
          
          <AnimatePresence mode="wait">
            
            {/* SCREEN 1: SPLASH SCREEN */}
            {activeScreen === 'SPLASH' && (
              <motion.div
                key="splash"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center py-8"
              >
                <div className="relative mb-8">
                  {/* Glowing neon clinical ring */}
                  <div className="absolute inset-0 -m-10 h-44 w-80 rounded-full bg-[#EAF8F8] blur-2xl clinical-pulse mx-auto opacity-70"></div>
                  
                  {/* Large Beautiful Brand Logo */}
                  <motion.div
                    animate={{ scale: [0.97, 1.03, 0.97] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="relative flex items-center justify-center rounded-3xl bg-white border-2 border-slate-100 p-5 shadow-[0_12px_48px_rgba(15,139,141,0.08)]"
                  >
                    <img 
                      src="https://appcdn.goqii.com/storeimg/48457_1779431951.jpg" 
                      alt="Al Salama Hospital Smart Vitals Logo" 
                      className="h-24 md:h-32 w-auto object-contain rounded-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1E293B] mb-2">
                  {t.splash.title}
                </h1>
                <p className="text-sm md:text-base font-semibold text-slate-500 max-w-lg leading-relaxed mb-6">
                  {t.splash.subtitle}
                </p>

                {/* Subtitle pulse lines */}
                <div className="flex items-center gap-1.5 bg-slate-100 rounded-full px-4 py-1.5 border border-slate-200 text-[10px] font-mono text-slate-600 font-bold tracking-widest leading-none">
                  <span className="h-1.5 w-1.5 bg-rose-500 rounded-full animate-ping"></span>
                  <span>{lang === 'en' ? 'LEPU MONITOR ACTIVE' : 'جهاز الفحص الطبي جاهز'}</span>
                </div>

                <div className="mt-14 flex items-center justify-center gap-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8]">{t.poweredBy}</span>
                </div>
              </motion.div>
            )}

            {/* SCREEN 2: LANGUAGE SELECTION */}
            {activeScreen === 'LANG_SELECT' && (
              <motion.div
                key="lang"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full py-8 text-center"
              >
                <h2 className="text-2xl font-black text-[#1E293B] mb-2">{t.langSelect.title}</h2>
                <p className="text-xs text-slate-500 max-w-md mx-auto mb-8">{t.langSelect.subtitle}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <button
                    onClick={() => {
                      setLang('en');
                      document.documentElement.dir = 'ltr';
                      handleNext();
                    }}
                    className="group rounded-3xl border border-slate-100 bg-white p-8 text-center hover:border-[#0F8B8D] hover:bg-[#EAF8F8]/30 hover:scale-[1.01] active:scale-[0.99] transition-all text-[#1E293B] shadow-[0_8px_30px_rgba(0,0,0,0.012)] flex flex-col items-center justify-center gap-4 cursor-pointer"
                  >
                    <span className="text-4xl">🇬🇧</span>
                    <div>
                      <h3 className="text-xl font-bold tracking-tight mb-1">{t.langSelect.enCard}</h3>
                      <p className="text-xs text-slate-500 font-medium">Select English for patient dashboard</p>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setLang('ar');
                      document.documentElement.dir = 'rtl';
                      handleNext();
                    }}
                    className="group rounded-3xl border border-slate-100 bg-white p-8 text-center hover:border-[#0F8B8D] hover:bg-[#EAF8F8]/30 hover:scale-[1.01] active:scale-[0.99] transition-all text-[#1E293B] shadow-[0_8px_30px_rgba(0,0,0,0.012)] flex flex-col items-center justify-center gap-4 cursor-pointer"
                  >
                    <span className="text-4xl">🇸🇦</span>
                    <div>
                      <h3 className="font-sans text-xl font-bold tracking-tight mb-1">{t.langSelect.arCard}</h3>
                      <p className="text-xs text-slate-500 font-medium font-sans">تحديد واجهة الاستخدام باللغة العربية</p>
                    </div>
                  </button>
                </div>
              </motion.div>
            )}
            {activeScreen === 'PATIENT_ID' && (
              <motion.div
                key="patient-id"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-5xl mx-auto py-4"
              >
                {/* Left Form controls */}
                <div className={`col-span-1 lg:col-span-7 flex flex-col justify-center ${isRtl ? 'order-last' : ''}`}>
                  <h2 className={`text-2xl font-black text-[#1E293B] mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t.patientId.title}
                  </h2>
                  <p className={`text-xs text-slate-500 leading-relaxed mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t.patientId.subtitle}
                  </p>

                  <div className="space-y-4">
                    {/* Input 1 */}
                    <div className="space-y-1.5 text-slate-500">
                      <label className={`block text-xs font-bold uppercase tracking-wider ${isRtl ? 'text-right' : 'text-left'}`}>
                        {t.patientId.patientIdLabel} <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        readOnly
                        placeholder={t.patientId.placeholderId}
                        value={inputNationalId}
                        className={`w-full font-mono text-lg font-bold rounded-2xl border-2 bg-slate-50 p-4 leading-none text-[#1E293B] focus:outline-none focus:border-[#0F8B8D] focus:bg-white text-center ${
                          patientIdError ? 'border-red-400' : 'border-slate-200'
                        }`}
                      />
                      {patientIdError && (
                        <p className={`text-xs font-semibold text-red-500 ${isRtl ? 'text-right' : 'text-left'}`}>
                          {patientIdError}
                        </p>
                      )}
                    </div>

                    {/* Input 2 */}
                    <div className="space-y-1.5 text-slate-500">
                      <label className={`block text-xs font-bold uppercase tracking-wider ${isRtl ? 'text-right' : 'text-left'}`}>
                        {t.patientId.appointmentIdLabel}
                      </label>
                      <input
                        type="text"
                        placeholder={t.patientId.placeholderAppt}
                        value={inputApptId}
                        onChange={(e) => setInputApptId(e.target.value)}
                        className="w-full text-sm rounded-2xl border-2 border-slate-200 bg-slate-50 p-4 text-[#1E293B] focus:outline-none focus:border-[#0F8B8D] focus:bg-white text-center"
                      />
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={handleBack}
                        className="rounded-2xl border-2 border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all text-sm shrink-0 cursor-pointer"
                      >
                        {t.backBtn}
                      </button>
                      <button
                        onClick={submitPatientId}
                        className="flex-1 rounded-2xl bg-[#0F8B8D] hover:bg-[#0d7a7c] px-6 py-4 font-bold text-white shadow-lg shadow-[#0F8B8D]/15 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>{t.continueBtn}</span>
                        {isRtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Touch Numeric Keypad */}
                <div className="col-span-1 lg:col-span-5 flex flex-col justify-center">
                  <div className="rounded-3xl border border-slate-150 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.02)]">
                    <div className="grid grid-cols-3 gap-3">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                        <button
                          key={digit}
                          onClick={() => handleNumClick(digit)}
                          className="number-pad-button h-14 rounded-2xl bg-slate-50 hover:bg-slate-100/90 text-xl font-bold font-mono text-slate-700 flex items-center justify-center border border-slate-200 shadow-sm cursor-pointer"
                        >
                          {digit}
                        </button>
                      ))}
                      <button
                        onClick={handleClear}
                        className="h-14 rounded-2xl bg-rose-50 hover:bg-rose-100/90 border border-rose-200 text-rose-600 text-xs font-bold leading-none flex items-center justify-center cursor-pointer"
                      >
                        {t.patientId.keypadClear}
                      </button>
                      <button
                        onClick={() => handleNumClick('0')}
                        className="number-pad-button h-14 rounded-2xl bg-slate-50 hover:bg-slate-100/90 text-xl font-bold font-mono text-slate-700 flex items-center justify-center border border-slate-200 shadow-sm cursor-pointer"
                      >
                        0
                      </button>
                      <button
                        onClick={handleBackspace}
                        className="h-14 rounded-2xl bg-slate-100 hover:bg-slate-200/90 border border-slate-200 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        ⌫
                      </button>
                    </div>
                    
                    <div className="mt-4 text-center">
                      <p className="text-[10px] text-slate-450 leading-snug">
                        {lang === 'en' 
                          ? 'Iqama / National ID starts with 1 or 2. Touch buttons above.' 
                          : 'رقم الإقامة يبدأ بـ ١ أو ٢. اضبط الأرقام من اللوحة أعلاه.'}
                      </p>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}

            {/* SCREEN 4: OTP VERIFICATION */}
            {activeScreen === 'OTP_VERIFY' && (
              <motion.div
                key="otpverify"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-5xl mx-auto py-4"
              >
                {/* Left verify flow */}
                <div className={`col-span-1 lg:col-span-7 flex flex-col justify-center ${isRtl ? 'order-last' : ''}`}>
                  <h2 className={`text-2xl font-black text-[#1E293B] mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t.otp.title}
                  </h2>
                  <p className={`text-xs text-slate-500 leading-relaxed mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t.otp.subtitle}
                  </p>

                  <div className="space-y-6">
                    {/* 6 Digit codes wrapper */}
                    <div className="flex gap-2.5 justify-center md:justify-start" dir="ltr">
                      {otpCode.map((char, idx) => (
                        <div
                          key={idx}
                          className={`h-14 w-11 rounded-xl border-2 flex items-center justify-center font-mono text-2xl font-extrabold transition-all ${
                            idx === otpIndex 
                              ? 'border-[#0F8B8D] text-[#0F8B8D] bg-white shadow-sm' 
                              : otpErrorFlag 
                                ? 'border-red-400 text-red-500 bg-red-50'
                                : 'border-slate-200 text-slate-700 bg-slate-50'
                          }`}
                        >
                          {char}
                        </div>
                      ))}
                    </div>

                    {/* Authenticator loader indicator */}
                    <AnimatePresence mode="wait">
                      {otpVerifying ? (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className={`flex items-center gap-3 bg-[#EAF8F8] border border-[#0F8B8D]/20 rounded-xl p-4 text-xs font-medium text-slate-700 ${isRtl ? 'flex-row-reverse' : ''}`}
                        >
                          <RefreshCw className="h-5 w-5 text-[#0F8B8D] animate-spin shrink-0" />
                          <span>{t.otp.loadingText}</span>
                        </motion.div>
                      ) : otpSuccess ? (
                        <motion.div 
                          className={`flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs font-semibold text-emerald-600 ${isRtl ? 'flex-row-reverse' : ''}`}
                        >
                          <Check className="h-5 w-5 bg-emerald-500 text-white rounded-full p-0.5" />
                          <span>{t.otp.successMessage}</span>
                        </motion.div>
                      ) : otpErrorFlag ? (
                        <motion.p className={`text-xs font-bold text-red-500 ${isRtl ? 'text-right' : 'text-left'}`}>
                          {t.otp.errorInvalid}
                        </motion.p>
                      ) : null}
                    </AnimatePresence>

                    {/* Button line */}
                    <div className="flex gap-4 pt-2">
                      <button
                        onClick={handleBack}
                        className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all text-sm shrink-0 cursor-pointer"
                      >
                        {t.backBtn}
                      </button>
                      <button
                        onClick={submitOtpVerify}
                        disabled={otpVerifying || otpSuccess}
                        className="flex-1 rounded-2xl bg-[#0F8B8D] hover:bg-[#0d7a7c] disabled:opacity-50 px-6 py-4 font-bold text-white shadow-lg shadow-[#0F8B8D]/15 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <UserCheck className="h-4.5 w-4.5" />
                        <span>Verify Security Token</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right numeric key pad helper */}
                <div className="col-span-1 lg:col-span-5 flex flex-col justify-center">
                  <div className="rounded-3xl border border-slate-150 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.02)]">
                    <div className="grid grid-cols-3 gap-3">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                        <button
                          key={digit}
                          onClick={() => handleNumClick(digit)}
                          className="number-pad-button h-14 rounded-2xl bg-slate-50 hover:bg-slate-100/90 text-xl font-bold font-mono text-slate-700 flex items-center justify-center border border-slate-200 shadow-sm cursor-pointer"
                        >
                          {digit}
                        </button>
                      ))}
                      <button
                        onClick={handleClear}
                        className="h-14 rounded-2xl bg-rose-50 hover:bg-rose-100/90 border border-rose-200 text-rose-600 text-xs font-bold flex items-center justify-center leading-none cursor-pointer"
                      >
                        {t.patientId.keypadClear}
                      </button>
                      <button
                        onClick={() => handleNumClick('0')}
                        className="number-pad-button h-14 rounded-2xl bg-slate-50 hover:bg-slate-100/90 text-xl font-bold font-mono text-slate-700 flex items-center justify-center border border-slate-200 shadow-sm cursor-pointer"
                      >
                        0
                      </button>
                      <button
                        onClick={handleBackspace}
                        className="h-14 rounded-2xl bg-slate-100 hover:bg-slate-200/90 border border-slate-200 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        ⌫
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}

            {/* SCREEN 5: PATIENT WELCOME SCREEN */}
            {activeScreen === 'WELCOME' && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col max-w-4xl mx-auto w-full py-4 text-slate-850"
              >
                {/* Greeting banner */}
                <div className="rounded-3xl border border-slate-100 bg-white p-6 md:p-8 shadow-[0_12px_36px_rgba(15,139,141,0.035)] mb-6 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF8F8] border border-[#0F8B8D]/20 text-[#0F8B8D]">
                      <User className="h-9 w-9" />
                    </div>
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <span className="text-xs uppercase font-bold tracking-widest text-[#0F8B8D] leading-none mb-1 block">
                        {lang === 'en' ? 'Verified Hospital Check-In' : 'التحقق معتمد بنجاح'}
                      </span>
                      <h2 className="text-xl md:text-2xl font-black text-[#1E293B]">
                        {t.welcome.greeting.replace('{name}', isRtl ? patient.nameAr : patient.nameEn)}
                      </h2>
                    </div>
                  </div>

                  {/* Quick stats clock */}
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 text-center font-mono text-xs w-full md:w-auto">
                    <span className="text-slate-400 block uppercase text-[10px] tracking-wider mb-0.5">{t.welcome.time}</span>
                    <span className="font-extrabold text-[#1E293B] text-sm">{patient.timeSlot} — Today</span>
                  </div>
                </div>

                {/* Patient / Clinic Information details bento card layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <HealthSummaryCard
                    label={t.welcome.doctor}
                    value={isRtl ? patient.doctorAr : patient.doctorEn}
                    subValue={lang === 'en' ? 'Consultant' : 'استشاري'}
                    icon={<UserCheck className="h-5 w-5" />}
                  />

                  <HealthSummaryCard
                    label={t.welcome.department}
                    value={isRtl ? patient.departmentAr : patient.departmentEn}
                    subValue="A4"
                    icon={<MapPin className="h-5 w-5" />}
                  />
                </div>

                {/* Seat Alert warning guidelines */}
                <div className={`flex gap-3 bg-amber-50/70 border border-amber-100 rounded-2xl p-5 mb-8 text-xs text-amber-700 leading-relaxed ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                  <Sparkles className="h-6 w-6 text-amber-500 shrink-0 animate-pulse mt-0.5" />
                  <span>{t.welcome.remainSeated}</span>
                </div>

                {/* Final CTA start block */}
                <div className="flex gap-4">
                  <button
                    onClick={handleBack}
                    className="rounded-2xl border-2 border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-55 transition-all text-sm shrink-0 cursor-pointer"
                  >
                    {t.backBtn}
                  </button>
                  <button
                    onClick={handleNext}
                    className="flex-1 rounded-2xl bg-[#0F8B8D] hover:bg-[#0d7a7c] px-6 py-4 text-sm font-black text-white hover:scale-[1.01] active:scale-[0.99] transition-all shadow-lg shadow-[#0F8B8D]/15 flex items-center justify-center gap-3 uppercase tracking-wider cursor-pointer"
                  >
                    <span>{t.startBtn}</span>
                    <ArrowRight className="h-5 w-5 animate-pulse" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCREEN 6: HOW IT WORKS SCREEN */}
            {activeScreen === 'HOW_IT_WORKS' && (
              <motion.div
                key="how-it-works"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col justify-between w-full max-w-5xl mx-auto py-2"
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-black text-[#1E293B] mb-2">{t.howItWorks.title}</h2>
                  <p className="text-xs text-slate-500 max-w-lg mx-auto">{t.howItWorks.subtitle}</p>
                </div>

                {/* Timeline Cards container (5 horizontal steps) */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">
                  
                  {/* Step 1: Temp */}
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 text-center flex flex-col items-center justify-between hover:border-[#0F8B8D]/30 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.01)]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF8F8] text-[#0F8B8D] mb-3">
                      <Thermometer className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#1E293B] mb-1">{t.howItWorks.cards.temp}</h4>
                      <p className="text-[10px] text-slate-500 line-clamp-3 leading-snug">{t.howItWorks.cards.tempDesc}</p>
                    </div>
                    <span className="font-mono text-[9px] bg-slate-50 text-slate-500 font-bold px-2 py-0.5 rounded-full mt-3 flex items-center gap-1.5 leading-none border border-slate-100">
                      <Clock className="h-2.5 w-2.5 text-[#0F8B8D]" /> 8s
                    </span>
                  </div>

                  {/* Step 2: BP */}
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 text-center flex flex-col items-center justify-between hover:border-[#0f8b8d]/30 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.01)]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#3A86FF] mb-3">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#1E293B] mb-1">{t.howItWorks.cards.bp}</h4>
                      <p className="text-[10px] text-slate-500 line-clamp-3 leading-snug">{t.howItWorks.cards.bpDesc}</p>
                    </div>
                    <span className="font-mono text-[9px] bg-slate-50 text-slate-500 font-bold px-2 py-0.5 rounded-full mt-3 flex items-center gap-1.5 leading-none border border-slate-100">
                      <Clock className="h-2.5 w-2.5 text-[#3A86FF]" /> 15s
                    </span>
                  </div>

                  {/* Step 3: SpO2 */}
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 text-center flex flex-col items-center justify-between hover:border-[#0F8B8D]/30 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.01)]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-3">
                      <Heart className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#1E293B] mb-1">{t.howItWorks.cards.spo2}</h4>
                      <p className="text-[10px] text-slate-500 line-clamp-3 leading-snug">{t.howItWorks.cards.spo2Desc}</p>
                    </div>
                    <span className="font-mono text-[9px] bg-slate-50 text-slate-500 font-bold px-2 py-0.5 rounded-full mt-3 flex items-center gap-1.5 leading-none border border-slate-100">
                      <Clock className="h-2.5 w-2.5 text-emerald-500" /> 8s
                    </span>
                  </div>

                  {/* Step 4: ECG */}
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 text-center flex flex-col items-center justify-between hover:border-[#0F8B8D]/30 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.01)]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 mb-3">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#1E293B] mb-1">{t.howItWorks.cards.ecg}</h4>
                      <p className="text-[10px] text-slate-500 line-clamp-3 leading-snug">{t.howItWorks.cards.ecgDesc}</p>
                    </div>
                    <span className="font-mono text-[9px] bg-slate-50 text-slate-500 font-bold px-2 py-0.5 rounded-full mt-3 flex items-center gap-1.5 leading-none border border-slate-100">
                      <Clock className="h-2.5 w-2.5 text-orange-500" /> 30s
                    </span>
                  </div>

                  {/* Step 5: Body scale */}
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 text-center flex flex-col items-center justify-between hover:border-[#0F8B8D]/30 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.01)]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600 mb-3">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#1E293B] mb-1">{t.howItWorks.cards.body}</h4>
                      <p className="text-[10px] text-slate-500 line-clamp-3 leading-snug">{t.howItWorks.cards.bodyDesc}</p>
                    </div>
                    <span className="font-mono text-[9px] bg-slate-50 text-slate-500 font-bold px-2 py-0.5 rounded-full mt-3 flex items-center gap-1.5 leading-none border border-slate-100">
                      <Clock className="h-2.5 w-2.5 text-yellow-500" /> 8s
                    </span>
                  </div>

                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleBack}
                    className="rounded-2xl border-2 border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all text-sm shrink-0 cursor-pointer"
                  >
                    {t.backBtn}
                  </button>
                  <button
                    onClick={handleNext}
                    className="flex-1 rounded-2xl bg-[#0F8B8D] hover:bg-[#0d7a7c] px-6 py-4 font-black text-white hover:scale-[1.01] active:scale-[0.99] transition-all text-sm shadow-xl shadow-[#0F8B8D]/15 uppercase tracking-wider cursor-pointer text-center flex justify-center items-center"
                  >
                    {t.beginBtn}
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCREEN 7: TEMPERATURE MEASUREMENT */}
            {activeScreen === 'TEMPERATURE' && (
              <motion.div
                key="temperature"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 w-full py-2"
              >
                {/* Left Panel: Device Visualization, waveforms and live meters */}
                <div className={`col-span-1 lg:col-span-6 flex flex-col gap-4 ${isRtl ? 'order-last' : ''}`}>
                  <DeviceAnimationPanel mode="temp" isReading={isMeasuring} />
                  
                  {/* Measurement status details and readings */}
                  <div className="grid grid-cols-2 gap-4">
                    <MedicalMetricCard
                      label="Sensed Ear Termo"
                      value={vitals.temperature}
                      unit="°C"
                      statusText={vitals.temperature >= 37.5 ? 'Fever Warning' : 'Healthy Normal'}
                      statusType={vitals.temperature >= 37.5 ? 'warning' : 'normal'}
                      icon={<Thermometer className="h-5 w-5" />}
                    />
                    <div className="rounded-2xl border border-slate-100 bg-white p-4 shrink-0 flex flex-col justify-center items-center">
                      <span className="text-[10px] uppercase font-bold text-slate-400 mb-2 leading-none">Measuring Timer</span>
                      <CircularProgressRing progress={progress} secondsRemaining={secondsRemaining} />
                    </div>
                  </div>
                </div>

                {/* Right Panel: Instructions, safety and skip control */}
                <div className="col-span-1 lg:col-span-6 flex flex-col justify-between gap-4">
                  <MedicalInstructionCard
                    title={t.temperature.title}
                    instructions={t.temperature.instructions}
                    lang={lang}
                  />

                  {/* Safety Notes Box */}
                  <div className={`rounded-2xl p-4 bg-slate-50 border border-slate-100 text-xs text-slate-500 font-medium leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>
                    <span className="text-[#0F8B8D] font-extrabold uppercase text-[10px] tracking-wide block mb-1">
                      {lang === 'en' ? 'Important Notes' : 'ملاحظات وتنبيهات هامة'}
                    </span>
                    <p>{t.temperature.importantNotes}</p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleBack}
                      className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      {t.backBtn}
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex-1 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 px-6 py-4 font-bold text-slate-600 shadow-sm text-xs leading-none cursor-pointer"
                    >
                      {t.skipBtn}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCREEN 8: BLOOD PRESSURE SCREEN */}
            {activeScreen === 'BLOOD_PRESSURE' && (
              <motion.div
                key="bloodpressure"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 w-full py-2"
              >
                {/* Left Panel */}
                <div className={`col-span-1 lg:col-span-7 flex flex-col gap-4 ${isRtl ? 'order-last' : ''}`}>
                  <DeviceAnimationPanel mode="bp" isReading={isMeasuring} />
                  
                  {/* Large Metrics Bento cards */}
                  <div className="grid grid-cols-3 gap-2">
                    <MedicalMetricCard
                      label="SYS (Pressure)"
                      value={vitals.bpSys}
                      unit="mmHg"
                      statusText={vitals.bpSys > 130 ? 'Pre-High' : 'Optimal'}
                      statusType={vitals.bpSys > 130 ? 'warning' : 'normal'}
                      icon={<Activity className="h-5 w-5 text-clinical-blue" />}
                      animationDelay={0.05}
                    />
                    <MedicalMetricCard
                      label="DIA (Pressure)"
                      value={vitals.bpDia}
                      unit="mmHg"
                      statusText={vitals.bpDia > 89 ? 'High' : 'Optimal'}
                      statusType={vitals.bpDia > 89 ? 'alert' : 'normal'}
                      icon={<Activity className="h-5 w-5 text-teal-400" />}
                      animationDelay={0.1}
                    />
                    <div className="rounded-2xl border border-slate-100 bg-white p-3 shrink-0 flex flex-col justify-center items-center">
                      <span className="text-[10px] uppercase font-bold text-slate-400 mb-2 font-mono">PNEUMATIC</span>
                      <CircularProgressRing progress={progress} secondsRemaining={secondsRemaining} />
                    </div>
                  </div>
                </div>

                {/* Right Panel */}
                <div className="col-span-1 lg:col-span-5 flex flex-col justify-between gap-4">
                  <MedicalInstructionCard
                    title={t.bloodPressure.title}
                    instructions={t.bloodPressure.instructions}
                    lang={lang}
                  />

                  {/* Safety standard readings */}
                  <div className={`rounded-2xl p-4 bg-slate-50 border border-slate-100 text-xs text-slate-505 font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    <span className="text-[#3A86FF] font-extrabold uppercase text-[10px] tracking-wide block mb-1">
                      {t.bloodPressure.classification}
                    </span>
                    <p>{t.bloodPressure.normalRange}</p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleBack}
                      className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-55 transition-all text-sm shrink-0 cursor-pointer"
                    >
                      {t.backBtn}
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex-1 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 px-6 py-4 font-bold text-slate-655 text-xs leading-none cursor-pointer"
                    >
                      {t.skipBtn}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCREEN 9: SpO2 PULSE OXIMETER */}
            {activeScreen === 'SPO2' && (
              <motion.div
                key="spo2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 w-full py-2"
              >
                {/* Left Panel */}
                <div className={`col-span-1 lg:col-span-6 flex flex-col gap-4 ${isRtl ? 'order-last' : ''}`}>
                  <DeviceAnimationPanel mode="spo2" isReading={isMeasuring} />
                  
                  {/* SpO2 layout results */}
                  <div className="grid grid-cols-2 gap-4">
                    <MedicalMetricCard
                      label="Oxygenation SpO₂"
                      value={vitals.spo2}
                      unit="%"
                      statusText={vitals.spo2 >= 95 ? 'Excellent' : 'Low O2 Oxygen'}
                      statusType={vitals.spo2 >= 95 ? 'normal' : 'alert'}
                      icon={<Heart className="h-5 w-5 text-red-400" />}
                    />
                    <div className="rounded-2xl border border-slate-100 bg-white p-4 shrink-0 flex flex-col justify-center items-center">
                      <span className="text-[10px] uppercase font-bold text-slate-400 mb-2 leading-none">Photometry Timer</span>
                      <CircularProgressRing progress={progress} secondsRemaining={secondsRemaining} />
                    </div>
                  </div>
                </div>

                {/* Right Panel */}
                <div className="col-span-1 lg:col-span-6 flex flex-col justify-between gap-4">
                  <MedicalInstructionCard
                    title={t.spo2.title}
                    instructions={t.spo2.instructions}
                    lang={lang}
                  />

                  {/* Safety warnings boxes */}
                  <div className="space-y-2">
                    <div className={`rounded-xl p-3 bg-rose-50 border border-rose-100 text-[11px] text-rose-600 leading-normal ${isRtl ? 'text-right' : 'text-left'}`}>
                      {t.spo2.warningNailPolish}
                    </div>
                    <div className={`rounded-xl p-3 bg-slate-50 border border-slate-100 text-[11px] text-slate-500 leading-normal ${isRtl ? 'text-right' : 'text-left'}`}>
                      {t.spo2.warningMotion}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleBack}
                      className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      {t.backBtn}
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex-1 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 px-6 py-4 font-bold text-slate-600 text-xs leading-none cursor-pointer"
                    >
                      {t.skipBtn}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCREEN 10: ECG MONITOR */}
            {activeScreen === 'ECG' && (
              <motion.div
                key="ecg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 w-full py-2"
              >
                {/* Left Panel: Waveforms, 3 tabs pal/chest/leg and live heart rate indicator */}
                <div className={`col-span-1 lg:col-span-7 flex flex-col gap-4 ${isRtl ? 'order-last' : ''}`}>
                  {/* Lead electrode configurations */}
                  <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                    <button
                      onClick={() => setActiveEcgTab('palm')}
                      className={`flex-1 rounded-lg py-1.5 text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        activeEcgTab === 'palm' 
                          ? 'bg-[#0F8B8D] text-white shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {t.ecg.tabs.palm}
                    </button>
                    <button
                      onClick={() => setActiveEcgTab('chest')}
                      className={`flex-1 rounded-lg py-1.5 text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        activeEcgTab === 'chest' 
                          ? 'bg-[#0F8B8D] text-white shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {t.ecg.tabs.chest}
                    </button>
                    <button
                      onClick={() => setActiveEcgTab('leg')}
                      className={`flex-1 rounded-lg py-1.5 text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        activeEcgTab === 'leg' 
                          ? 'bg-[#0F8B8D] text-white shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {t.ecg.tabs.leg}
                    </button>
                  </div>

                  {/* HIGH PERFORMANCE ECG SWEEPER */}
                  <ECGWaveform isActive={isMeasuring} heartRate={vitals.ecgHeartRate} tab={activeEcgTab} />

                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-2xl border border-slate-150 bg-white p-4 flex flex-col justify-center items-center">
                      <PulseAnimation active={isMeasuring} />
                    </div>
                    
                    <MedicalMetricCard
                      label="ECG Heart Rate"
                      value={vitals.ecgHeartRate}
                      unit="bpm"
                      statusText={isMeasuring ? 'Tracing Wave...' : t.ecg.normalSinus}
                      statusType="normal"
                      icon={<Heart className="h-5 w-5 text-emerald-500 animate-pulse" />}
                    />

                    <div className="rounded-2xl border border-slate-100 bg-white p-3 flex flex-col justify-center items-center">
                      <span className="text-[9px] uppercase font-bold text-slate-400 mb-2 font-mono">Sweep Timer</span>
                      <CircularProgressRing progress={progress} secondsRemaining={secondsRemaining} />
                    </div>
                  </div>
                </div>

                {/* Right Panel */}
                <div className="col-span-1 lg:col-span-5 flex flex-col justify-between gap-4">
                  <MedicalInstructionCard
                    title={t.ecg.title}
                    instructions={t.ecg.instructions}
                    lang={lang}
                  />

                  {/* Symmetrical trace information */}
                  <div className={`rounded-2xl p-4 bg-slate-50 border border-slate-100 text-xs text-slate-500 font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    <span className="text-emerald-600 font-extrabold uppercase text-[10px] tracking-wide block mb-1">
                      {t.ecg.rhythm}
                    </span>
                    <p className="font-semibold text-slate-800 text-sm mb-1">
                      {isRtl ? vitals.ecgRhythmAr : vitals.ecgRhythmEn}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {lang === 'en' ? 'Normal electrical sinus signals recorded. No cardiac bradycardia or fibrillation detected.' : 'تم تسجيل الإشارات الكهربية الجيبية الطبيعية. لم يلاحظ أي مؤشر تباطؤ أو تسارع غير طبيعي.'}
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleBack}
                      className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      {t.backBtn}
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex-1 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 px-6 py-4 font-bold text-slate-655 text-xs leading-none cursor-pointer"
                    >
                      {t.skipBtn}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCREEN 11: BODY COMPOSITION SCALE */}
            {activeScreen === 'BODY_COMPOSITION' && (
              <motion.div
                key="body-comp"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 w-full py-2"
              >
                {/* Left Panel */}
                <div className={`col-span-1 lg:col-span-7 flex flex-col gap-4 ${isRtl ? 'order-last' : ''}`}>
                  <DeviceAnimationPanel mode="scale" isReading={isMeasuring} />
                  
                  {/* Weight results cards */}
                  <div className="grid grid-cols-3 gap-2">
                    <MedicalMetricCard
                      label={t.bodyComp.weight}
                      value={vitals.weight}
                      unit="kg"
                      statusText="Nominal"
                      statusType="normal"
                      icon={<Activity className="h-5 w-5 text-yellow-500" />}
                    />
                    <MedicalMetricCard
                      label={t.bodyComp.bmi}
                      value={vitals.bmi}
                      unit="index"
                      statusText={vitals.bmi >= 25 ? 'Overweight' : 'Normal Weight'}
                      statusType={vitals.bmi >= 25 ? 'warning' : 'normal'}
                      icon={<CheckCircle2 className="h-5 w-5 text-teal-400" />}
                    />
                    <div className="rounded-2xl border border-slate-100 bg-white p-3 shrink-0 flex flex-col justify-center items-center">
                      <span className="text-[10px] uppercase font-bold text-slate-400 mb-2 font-mono">BIA MATRIX</span>
                      <CircularProgressRing progress={progress} secondsRemaining={secondsRemaining} />
                    </div>
                  </div>
                </div>

                {/* Right Panel */}
                <div className="col-span-1 lg:col-span-5 flex flex-col justify-between gap-4">
                  <MedicalInstructionCard
                    title={t.bodyComp.title}
                    instructions={t.bodyComp.instructions}
                    lang={lang}
                  />

                  {/* Interactive BMI scale parameters details row */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-4 space-y-3 font-mono text-[10px] shadow-[0_8px_30px_rgba(0,0,0,0.005)]">
                    <div className="flex justify-between items-center text-slate-400 uppercase font-black">
                      <span>{t.bodyComp.classification}</span>
                      <span className="text-yellow-600 font-extrabold text-xs">Standard BMI Range</span>
                    </div>
                    
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex">
                      <div className="h-full w-[25%] bg-blue-400/80" title="Underweight <18.5" />
                      <div className="h-full w-[35%] bg-emerald-500" title="Normal 18.5-24.9" />
                      <div className="h-full w-[25%] bg-amber-400" title="Overweight 25-29.9" />
                      <div className="h-full w-[15%] bg-red-400" title="Obese >30" />
                    </div>

                    <div className="flex justify-between text-slate-400 text-[8px]">
                      <span>&lt;18.5</span>
                      <span>18.5 - 24.9</span>
                      <span>25 - 29.9</span>
                      <span>&gt;30</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleBack}
                      className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      {t.backBtn}
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex-1 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 px-6 py-4 font-bold text-slate-655 text-xs leading-none cursor-pointer"
                    >
                      {t.skipBtn}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCREEN 12: DATA SYNC CLOUD CONNECT */}
            {activeScreen === 'DATA_SYNC' && (
              <motion.div
                key="datasync"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col justify-center items-center text-center max-w-3xl mx-auto py-8 w-full"
              >
                <div className="relative mb-6">
                  {/* Glowing medical cloud ring */}
                  <div className="absolute inset-0 -m-8 h-32 w-32 rounded-full bg-[#0F8B8D]/5 blur-xl mx-auto clinical-pulse"></div>
                  
                  <motion.div
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EAF8F8] border border-[#0F8B8D]/25 text-[#0F8B8D] shadow-[0_12px_42px_rgba(15,139,141,0.08)]"
                  >
                    <ShieldCheck className="h-10 w-10 text-[#0F8B8D] animate-pulse" />
                  </motion.div>
                </div>

                <h2 className="text-xl md:text-2xl font-black text-[#1E293B] mb-2">{t.dataSync.title}</h2>
                <p className="text-xs text-slate-500 max-w-sm mb-8 leading-relaxed mx-auto">{t.dataSync.subtitle}</p>

                {/* Interactive check items checklist matching progress % */}
                <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-5 space-y-3 font-mono text-[10px] text-slate-500 text-left relative shrink-0 shadow-[0_8px_30px_rgba(0,0,0,0.015)]">
                  <div className="flex items-center gap-2 mb-2 justify-start border-b border-slate-100 pb-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                    <span className="font-extrabold uppercase text-[#1E293B] tracking-wider">HL7/FHIR Telemetry Package Transmit</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] mb-3">
                    <span className="text-slate-500 font-bold">Secure Handshake Progress</span>
                    <span className="font-extrabold text-[#0F8B8D]">{progress}%</span>
                  </div>

                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
                    <div className="h-full bg-[#0F8B8D] transition-all duration-150" style={{ width: `${progress}%` }} />
                  </div>

                  <div className="space-y-2 pt-2 text-[10px]">
                    <div className="flex items-center gap-2">
                      <span className={`h-4.5 w-4.5 rounded-full flex items-center justify-center border text-[9px] font-bold ${progress >= 20 ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 text-slate-300'}`}>✓</span>
                      <span className={progress >= 20 ? 'text-[#1E293B] font-bold' : 'text-slate-400'}>{t.dataSync.checklist.temp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`h-4.5 w-4.5 rounded-full flex items-center justify-center border text-[9px] font-bold ${progress >= 40 ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 text-slate-300'}`}>✓</span>
                      <span className={progress >= 40 ? 'text-[#1E293B] font-bold' : 'text-slate-400'}>{t.dataSync.checklist.bp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`h-4.5 w-4.5 rounded-full flex items-center justify-center border text-[9px] font-bold ${progress >= 60 ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 text-slate-300'}`}>✓</span>
                      <span className={progress >= 60 ? 'text-[#1E293B] font-bold' : 'text-slate-400'}>{t.dataSync.checklist.spo2}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`h-4.5 w-4.5 rounded-full flex items-center justify-center border text-[9px] font-bold ${progress >= 80 ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 text-slate-300'}`}>✓</span>
                      <span className={progress >= 80 ? 'text-[#1E293B] font-bold' : 'text-slate-400'}>{t.dataSync.checklist.ecg}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`h-4.5 w-4.5 rounded-full flex items-center justify-center border text-[9px] font-bold ${progress >= 100 ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 text-slate-300'}`}>✓</span>
                      <span className={progress >= 100 ? 'text-[#1E293B] font-bold' : 'text-slate-400'}>{t.dataSync.checklist.body}</span>
                    </div>
                  </div>

                  <p className="text-[9px] text-[#64748B] text-center pt-2 italic">
                    {lang === 'en' ? 'Securing transmission logs... Your HIPAA compliance is guaranteed.' : 'يتم تأمين سجلات الإرسال... خصوصيتك الطبية مضمونة ومحمية لدينا.'}
                  </p>
                </div>
              </motion.div>
            )}

            {/* SCREEN 13: SUCCESS COMPLETE SCREEN */}
            {activeScreen === 'SUCCESS' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col justify-center items-center text-center max-w-4xl mx-auto py-4 text-slate-800 w-full"
              >
                <div className="relative mb-6">
                  {/* Double pulsing rings */}
                  <div className="absolute inset-0 -m-8 h-32 w-32 rounded-full bg-emerald-500/5 transition-all blur-xl clinical-pulse mx-auto"></div>
                  
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/10"
                  >
                    <Check className="h-10 w-10 stroke-[3px]" />
                  </motion.div>
                </div>

                <h2 className="text-2xl md:text-3xl font-black mb-1 text-[#1E293B]">{t.success.title}</h2>
                <p className="text-xs text-slate-500 mb-8 font-semibold">{t.success.subtitle}</p>

                {/* Clinic Guidance Ticket layout resembling receipts */}
                <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_12px_45px_rgba(0,0,0,0.012)] relative overflow-hidden mb-8" id="opd-ticket-printout">
                  <span className="absolute top-0 right-0 h-16 w-16 bg-[#0F8B8D]/5 rounded-bl-[100px] border-l border-b border-slate-100 pointer-events-none"></span>
                  
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4 text-[10px] font-mono text-slate-400">
                    <span className="font-extrabold uppercase">AL SALAMA OUTPATIENT CLINIC</span>
                    <span className="font-bold text-[#0F8B8D]">OPD-203</span>
                  </div>

                  <div className="space-y-4">
                    <div className="text-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 block uppercase font-black mb-1">{t.success.guidenceTitle}</span>
                      <h4 className="text-lg font-extrabold text-[#0F8B8D] mb-1">
                        {t.success.department}
                      </h4>
                      <p className="text-sm font-black text-slate-700 font-sans mt-0.5">
                        {t.success.room}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-left font-mono text-[9px] text-slate-400">
                      <div>
                        <span>PATIENT</span>
                        <p className="text-xs font-black text-slate-800 mt-0.5 truncate">{isRtl ? patient.nameAr : patient.nameEn}</p>
                      </div>
                      <div>
                        <span>APPOINTMENT ID</span>
                        <p className="text-xs font-black text-slate-850 mt-0.5">{patient.appointmentId}</p>
                      </div>
                    </div>
                  </div>

                  {/* Cut jagged line effect */}
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-[radial-gradient(#e2e8f0_1px,transparent_1.5px)] [background-size:8px_8px] opacity-40"></div>
                </div>

                <div className="w-full max-w-md">
                  <button
                    onClick={handleNext}
                    className="w-full rounded-2xl bg-[#0F8B8D] hover:bg-[#0d7a7c] px-6 py-4 text-sm font-black text-white transition-all shadow-xl shadow-[#0F8B8D]/15 uppercase tracking-wider cursor-pointer"
                  >
                    {t.finishBtn}
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCREEN 14: THANK YOU SCREEN */}
            {activeScreen === 'THANK_YOU' && (
              <motion.div
                key="thankyou"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col justify-center items-center text-center max-w-2xl mx-auto py-8 w-full gap-4 text-slate-800"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF8F8] border border-[#0F8B8D]/20 text-[#0F8B8D] mb-4 clinical-pulse">
                  <Activity className="h-8 w-8" />
                </div>

                <h2 className="text-2xl md:text-3xl font-black text-[#1E293B]">{t.thankYou.title}</h2>
                <p className="text-xs text-slate-500 max-w-md leading-relaxed">
                  {t.thankYou.subtitle}
                </p>

                <div className="rounded-xl border border-slate-100 bg-white p-4 max-w-md text-xs text-slate-500 mt-4 shadow-[0_4px_20px_rgba(0,0,0,0.005)]">
                  <p>{t.thankYou.brandingMessage}</p>
                </div>

                {/* Automatically circular clock countdown returning to landing pages */}
                <div className="mt-14 inline-flex items-center gap-1.5 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200 text-[10px] font-mono text-slate-500 font-bold tracking-wider animate-pulse leading-none">
                  <span>{t.thankYou.resetMessage}</span>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

         </div>
      </main>

      {/* DISCREET TESTING BYPASS INTERACTIVE SCREEN NAVIGATOR CONTROLLER */}
      <footer className="w-full border-t border-slate-100 bg-white px-6 py-3 shrink-0 flex items-center justify-between text-xs text-slate-500 font-mono z-20">
        <div className="flex items-center gap-4">
          <span className="text-[10px] uppercase font-black text-slate-450 tracking-wider">
            {lang === 'en' ? 'Bilingual Check-In Clinic' : 'المستثمر الطبي الذاتي'}
          </span>
          <div className="h-4 w-[1px] bg-slate-200"></div>
          <span className="text-slate-450 font-bold">Step {currentStepNum} / 14</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Collapse/Expand test panel trigger */}
          <button
            onClick={() => setShowDevPanel(!showDevPanel)}
            className="rounded px-2.5 py-1.2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-800 flex items-center gap-1.5 text-[10px] leading-none tracking-tight font-bold font-mono transition-all uppercase cursor-pointer"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span>{showDevPanel ? (lang === 'en' ? 'Hide Inspector Rig' : 'إخفاء لوحة المحاكاة') : (lang === 'en' ? 'Show Inspector Rig' : 'عرض لوحة المحاكاة')}</span>
          </button>
        </div>
      </footer>

      {/* Sliding Overlays Dev panel container */}
      <AnimatePresence>
        {showDevPanel && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            className="fixed inset-x-4 bottom-14 md:bottom-16 bg-[#0b131e] border-2 border-slate-800 rounded-3xl p-5 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] z-40 max-w-5xl mx-auto flex flex-col md:flex-row gap-6"
            id="simulation-control-terminal"
          >
            {/* Quick manual screens jump panel left-side */}
            <div className="flex-1 md:border-r border-slate-800 md:pr-6">
              <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-800 text-xs">
                <LayoutList className="h-4 w-4 text-clinical-blue animate-pulse" />
                <span className="font-extrabold uppercase text-slate-300">Screen Sequence Rig Bypass (Jump instantly)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
                {screenSequence.map((screen, idx) => (
                  <button
                    key={screen}
                    onClick={() => {
                      setActiveScreen(screen);
                      // Turn off active animation states
                      setIsMeasuring(false);
                    }}
                    className={`rounded-lg py-1 px-2 text-[8px] sm:text-[9px] text-left font-mono transition-all border block uppercase truncate cursor-pointer ${
                      activeScreen === screen 
                        ? 'bg-clinical-blue text-white font-bold border-clinical-blue shadow-md' 
                        : 'bg-slate-950 text-slate-450 border-slate-850 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    {idx + 1}. {screen}
                  </button>
                ))}
              </div>
              
              <div className="mt-4 rounded-xl bg-slate-950 p-3 border border-slate-850 text-[10px] text-slate-500 font-mono leading-relaxed">
                <span className="text-white font-bold block mb-1">💡 Sandbox Sim Guidance:</span>
                <p>Feel free to click any screen to audit its responsive design, elegant typography, translations, and device state indicators directly without fulfilling prerequisites.</p>
              </div>
            </div>

            {/* Adjustable vitals panels right-side */}
            <div className="flex-1">
              <DeviceSimulationPanel
                deviceState={deviceState}
                vitals={vitals}
                onDeviceUpdate={handleDeviceStateUpdate}
                onVitalsUpdate={handleVitalsUpdate}
                lang={lang}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </TabletKioskFrame>
  );
}
