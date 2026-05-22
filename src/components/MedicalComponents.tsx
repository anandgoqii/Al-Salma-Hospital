import { useEffect, useRef, useState, ReactNode } from 'react';
import { 
  Heart, Activity, Thermometer, Info, Check, ShieldCheck, 
  Wifi, Battery, RefreshCw, Sparkles, Clock, MapPin, 
  User, CheckCircle2, ChevronRight, ChevronLeft, Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, LepuDeviceState } from '../types';
import { TranslationSet } from '../localization/translations';

// Arabic Translator helper wrapper
export function getLocalizedText(
  translations: Record<'en' | 'ar', TranslationSet>, 
  lang: Language
): TranslationSet {
  return translations[lang];
}

// 1. HOSPITAL HEADER BAR
interface HospitalHeaderBarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  deviceState: LepuDeviceState;
  screenTitle: string;
  screenSubtitle: string;
}

export function HospitalHeaderBar({
  currentLang,
  onLanguageChange,
  deviceState,
  screenTitle,
  screenSubtitle
}: HospitalHeaderBarProps) {
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString(currentLang === 'ar' ? 'ar-SA' : 'en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        })
      );
      setDateStr(
        now.toLocaleDateString(currentLang === 'ar' ? 'ar-SA' : 'en-US', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [currentLang]);

  const isRtl = currentLang === 'ar';

  return (
    <header className="relative w-full border-b border-slate-200 bg-white py-4 px-6 shadow-sm z-10" id="hospital-header">
      <div className={`flex flex-col md:flex-row items-center justify-between gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
        
        {/* Hospital Branding */}
        <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <div className="flex items-center h-14 md:h-16">
            <img 
              src="https://appcdn.goqii.com/storeimg/48457_1779431951.jpg" 
              alt="Al Salama Hospital Smart Vitals" 
              className="h-12 md:h-14 w-auto object-contain rounded-xl border border-slate-100 bg-white p-1 shadow-sm"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Adaptive Screen Title */}
        <div className="hidden lg:block text-center flex-1 max-w-md mx-4">
          <h2 className="text-xs font-bold tracking-widest text-[#0F8B8D] uppercase">
            {screenTitle}
          </h2>
          <p className="text-[10px] text-slate-400 font-medium mt-0.5">
            {screenSubtitle}
          </p>
        </div>

        {/* Clock, Language Selection, Device Status */}
        <div className={`flex flex-wrap items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
          
          {/* Calendar & Clock */}
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-2 border border-slate-100 font-mono text-xs text-slate-600">
            <div className="flex items-center gap-1.5 border-r border-slate-200 pr-3 rtl:border-l rtl:border-r-0 rtl:pr-0 rtl:pl-3">
              <Calendar className="h-3.5 w-3.5 text-[#0F8B8D]" />
              <span>{dateStr}</span>
            </div>
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <Clock className="h-3.5 w-3.5 text-[#3A86FF] animate-pulse" />
              <span className="min-w-[80px] text-center">{timeStr}</span>
            </div>
          </div>

          {/* Device Telemetry Pill */}
          <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 border border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse"></span>
              <span className="text-[10px] font-mono font-bold text-slate-500">Lepu PC-303</span>
            </div>
            <div className="h-3 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-1">
              <Battery className={`h-3.5 w-3.5 ${deviceState.batteryLevel < 20 ? 'text-red-500' : 'text-emerald-500'}`} />
              <span className="text-[10px] text-slate-600 font-bold">{deviceState.batteryLevel}%</span>
            </div>
          </div>

          {/* Bilingual Selector */}
          <div className="flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200" id="lang-switch-toggle">
            <button
              onClick={() => onLanguageChange('en')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer transition-all duration-155 ${
                currentLang === 'en'
                  ? 'bg-[#0F8B8D] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange('ar')}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer transition-all duration-155 ${
                currentLang === 'ar'
                  ? 'bg-[#0F8B8D] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              العربية
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}

// 2. MEDICAL METRIC CARD
interface MedicalMetricCardProps {
  label: string;
  value: string | number;
  unit: string;
  statusText?: string;
  statusType?: 'normal' | 'warning' | 'alert';
  icon: ReactNode;
  animationDelay?: number;
}

export function MedicalMetricCard({
  label,
  value,
  unit,
  statusText,
  statusType = 'normal',
  icon,
  animationDelay = 0
}: MedicalMetricCardProps) {
  const statusColorMap = {
    normal: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    warning: 'text-amber-600 bg-amber-50 border-amber-100',
    alert: 'text-rose-600 bg-rose-50 border-rose-100'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: animationDelay }}
      className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_12px_36px_rgba(15,139,141,0.04)] hover:shadow-[0_16px_40px_rgba(15,139,141,0.07)] hover:border-slate-200 transition-all"
    >
      {/* Decorative pulse glow in card back */}
      <div className="absolute right-0 top-0 -mr-6 -mt-6 h-20 w-20 rounded-full bg-[#EAF8F8] blur-xl opacity-40"></div>
      
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</span>
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-50 text-[#0F8B8D] border border-slate-100 shadow-inner">
          {icon}
        </div>
      </div>

      <div className="flex items-baseline gap-1">
        <span className="font-mono text-3xl font-black tracking-tight text-[#1E293B]">
          {value}
        </span>
        <span className="text-sm font-semibold text-slate-400 font-mono">{unit}</span>
      </div>

      {statusText && (
        <div className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${statusColorMap[statusType]}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
          <span>{statusText}</span>
        </div>
      )}
    </motion.div>
  );
}

// 3. DEVICE CONNECTION CARD (Lepu PC-303 Status)
interface DeviceConnectionCardProps {
  deviceState: LepuDeviceState;
  onPairToggle: () => void;
  lang: Language;
}

export function DeviceConnectionCard({
  deviceState,
  onPairToggle,
  lang
}: DeviceConnectionCardProps) {
  const isRtl = lang === 'ar';
  
  return (
    <div className="rounded-3xl border border-slate-105 bg-white p-5 shadow-[0_12px_36px_rgba(15,139,141,0.03)] text-slate-800" id="device-connection-card">
      <div className={`flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
        <div className={isRtl ? 'text-right' : 'text-left'}>
          <div className="flex items-center gap-1.5 mb-1 justify-start rtl:flex-row-reverse">
            <span className="relative flex h-2.5 w-2.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${deviceState.connectionStatus === 'connected' ? 'bg-[#0F8B8D]' : 'bg-slate-300'}`}></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${deviceState.connectionStatus === 'connected' ? 'bg-[#0F8B8D]' : 'bg-slate-400'}`}></span>
            </span>
            <h4 className="text-sm font-black text-[#1E293B] tracking-tight">Lepu PC-303 Vital Monitor</h4>
          </div>
          <p className="text-xs text-slate-400">
            {lang === 'en' ? 'Serial ID: LEPU-PC303-9981' : 'الرقم التسلسلي: LEPU-PC303-9981'}
          </p>
        </div>
        <button
          onClick={onPairToggle}
          className={`rounded-xl px-3 py-1.5 text-xs font-bold flex items-center gap-1 border cursor-pointer transition-all ${
            deviceState.connectionStatus === 'connected'
              ? 'border-emerald-250 bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
              : 'border-[#0F8B8D]/20 bg-[#EAF8F8] text-[#0F8B8D] hover:bg-[#EAF8F8]/80'
          }`}
        >
          <RefreshCw className="h-3 w-3 animate-spin-slow" />
          <span>
            {deviceState.connectionStatus === 'connected' 
              ? (lang === 'en' ? 'Re-calibrate' : 'إعادة المعايرة')
              : (lang === 'en' ? 'Pair Device' : 'اقتران الجهاز')}
          </span>
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
        <div className="text-center rounded-2xl bg-slate-50 p-2.5 border border-slate-100/80">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
            {lang === 'en' ? 'Battery' : 'البطارية'}
          </div>
          <div className="text-sm font-mono font-black text-[#22C55E]">{deviceState.batteryLevel}%</div>
        </div>
        <div className="text-center rounded-2xl bg-slate-50 p-2.5 border border-slate-100/80">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
            {lang === 'en' ? 'Latency' : 'زمن الاستجابة'}
          </div>
          <div className="text-sm font-mono font-black text-slate-600">14 ms</div>
        </div>
        <div className="text-center rounded-2xl bg-slate-50 p-2.5 border border-slate-100/80">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
            {lang === 'en' ? 'Bluetooth Signal' : 'الإشارة'}
          </div>
          <div className="text-sm font-mono font-black text-[#0F8B8D]">{deviceState.signalQuality}%</div>
        </div>
      </div>
    </div>
  );
}

// 4. HIGH-PERFORMANCE ECG WAVEFORM SWEEPER CANVAS
interface ECGWaveformProps {
  isActive: boolean;
  heartRate: number;
  tab: 'palm' | 'chest' | 'leg';
}

export function ECGWaveform({ isActive, heartRate, tab }: ECGWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width;
    let height = canvas.height;

    // Resizing logic
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      width = canvas.width;
      height = canvas.height;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    handleResize();
    const resizeObserver = new ResizeObserver(() => handleResize());
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // ECG wave mathematics
    let x = 0;
    const points: { x: number; y: number }[] = Array.from({ length: 400 }, (_, i) => ({ x: i, y: 0 }));
    let index = 0;

    const getWaveValue = (phase: number) => {
      // Create a gorgeous clinical QRS complex
      // Phase varies 0 to 1
      if (!isActive) {
        // Flat noise line
        return Math.sin(phase * Math.PI * 15) * 0.5 + (Math.random() - 0.5) * 0.4;
      }

      // ECG wave segments
      if (phase > 0.05 && phase < 0.09) {
        // P-wave
        const pPhase = (phase - 0.05) / 0.04;
        return Math.sin(pPhase * Math.PI) * 4;
      }
      if (phase >= 0.11 && phase <= 0.13) {
        // Q-drop
        return -2.5;
      }
      if (phase > 0.13 && phase < 0.18) {
        // QRS spike
        const rPhase = (phase - 0.13) / 0.05;
        if (rPhase < 0.5) {
          return -2.5 + (rPhase * 2) * 36; // sharp peak
        } else {
          return 33.5 - ((rPhase - 0.5) * 2) * 39.5; // sharp drop
        }
      }
      if (phase >= 0.18 && phase <= 0.20) {
        // S spike deep drop
        return -6;
      }
      if (phase > 0.20 && phase < 0.24) {
        // Recovery
        const sPhase = (phase - 0.20) / 0.04;
        return -6 + (sPhase) * 6;
      }
      if (phase > 0.32 && phase < 0.45) {
        // T-wave (ventricular repolarization)
        const tPhase = (phase - 0.32) / 0.13;
        return Math.sin(tPhase * Math.PI) * 6.5;
      }

      // baseline noise
      return (Math.random() - 0.5) * 0.4;
    };

    // Beats per frame scaling
    const bps = heartRate / 60; // beats per second
    let time = 0;

    const render = () => {
      // Clear or overlay
      const displayWidth = width / window.devicePixelRatio;
      const displayHeight = height / window.devicePixelRatio;

      ctx.clearRect(0, 0, displayWidth, displayHeight);

      // Draw red ECG grid lines in the background
      ctx.strokeStyle = 'rgba(15, 139, 141, 0.07)';
      ctx.lineWidth = 1;
      const gridSpacing = 20;

      for (let i = 0; i < displayWidth; i += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, displayHeight);
        ctx.stroke();
      }
      for (let j = 0; j < displayHeight; j += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(displayWidth, j);
        ctx.stroke();
      }

      // Draw lead metadata text
      ctx.fillStyle = 'rgba(15, 139, 141, 0.6)';
      ctx.font = '10px monospace';
      ctx.fillText(`LEAD ${tab.toUpperCase()} — SPEED 25mm/s`, 12, 20);
      ctx.fillText(`AMPLITUDE 10mm/mV`, 12, 34);

      // Advance ECG point array
      time += 0.007;
      const currentPhase = (time * bps) % 1.0;
      const ecgY = getWaveValue(currentPhase);

      const midline = displayHeight / 2;
      // Map wave amplitude slightly different for palms, leg, chest leads
      const amplitudeModifier = tab === 'chest' ? 1.25 : tab === 'leg' ? 0.8 : 1.0;
      const targetY = midline - (ecgY * amplitudeModifier * 1.5);

      // Insert targetY to our running sweep array
      points[index] = { x: x, y: targetY };

      // Draw wave path
      ctx.beginPath();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = isActive ? '#0F8B8D' : '#64748B';
      
      // Shadow glow effect
      ctx.shadowBlur = isActive ? 10 : 0;
      ctx.shadowColor = '#0F8B8D';

      let isFirst = true;

      for (let i = 0; i < points.length; i++) {
        // Draw the point unless it's within the eraser gap (current sweep index)
        const distanceToSweep = (i - index + points.length) % points.length;
        if (distanceToSweep > points.length - 25) {
          // Eraser gap
          continue;
        }

        const screenX = (i / points.length) * displayWidth;
        const pt = points[i];

        if (isFirst || distanceToSweep === points.length - 24) {
          ctx.beginPath();
          ctx.moveTo(screenX, pt.y || midline);
          isFirst = false;
        } else {
          ctx.lineTo(screenX, pt.y || midline);
        }
      }
      ctx.stroke();

      // Reset shadows for solid dots
      ctx.shadowBlur = 0;

      // Draw trailing locator dot
      if (isActive) {
        const sweepX = (index / points.length) * displayWidth;
        ctx.beginPath();
        ctx.arc(sweepX, targetY, 4, 0, 2 * Math.PI);
        ctx.fillStyle = '#22C55E';
        ctx.fill();
      }

      // Move indices
      index = (index + 1) % points.length;
      x = (x + 1) % displayWidth;

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, [isActive, heartRate, tab]);

  return (
    <div className="relative w-full h-[220px] rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-2 overflow-hidden ecg-grid-bg">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

// 5. PULSE ANIMATION ICON
export function PulseAnimation({ active = true }: { active?: boolean }) {
  return (
    <div className="relative flex items-center justify-center h-20 w-20">
      <AnimatePresence>
        {active && (
          <>
            <motion.div
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={{ scale: 1.8, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeOut" }}
              className="absolute h-16 w-16 rounded-full bg-rose-500/10 border-2 border-rose-500/20"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0.6 }}
              animate={{ scale: 1.4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeOut", delay: 0.5 }}
              className="absolute h-16 w-16 rounded-full bg-rose-500/5 border border-rose-500/10"
            />
          </>
        )}
      </AnimatePresence>
      <div className={`relative h-14 w-14 rounded-full flex items-center justify-center bg-rose-500/15 border border-rose-500/30 text-rose-450 ${active ? 'clinical-pulse' : ''}`}>
        <Heart className="h-7 w-7 fill-current" />
      </div>
    </div>
  );
}

// 6. CIRCULAR PROGRESS RING TIMER
interface CircularProgressRingProps {
  progress: number; // percentage 0-100
  secondsRemaining: number;
}

export function CircularProgressRing({ progress, secondsRemaining }: CircularProgressRingProps) {
  const radius = 54;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
        <circle
          stroke="rgba(226, 232, 240, 1)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <motion.circle
          stroke="#0F8B8D"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          transition={{ duration: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-3xl font-black text-[#1E293B]">
          {secondsRemaining}
        </span>
        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">SEC</span>
      </div>
    </div>
  );
}

// 7. MEDICAL INSTRUCTION CARD
interface MedicalInstructionCardProps {
  title: string;
  instructions: string[];
  lang: Language;
}

export function MedicalInstructionCard({
  title,
  instructions,
  lang
}: MedicalInstructionCardProps) {
  const isRtl = lang === 'ar';
  
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_12px_36px_rgba(15,139,141,0.03)]" id="medical-instruction-card">
      <h3 className={`flex items-center gap-2 text-sm font-black text-[#1E293B] mb-4 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <Info className="h-4.5 w-4.5 text-[#0F8B8D] shrink-0" />
        <span>{title}</span>
      </h3>
      <ol className={`space-y-3 ${isRtl ? 'text-right' : 'text-left'}`}>
        {instructions.map((inst, index) => (
          <li key={index} className={`flex gap-3 text-xs leading-relaxed text-slate-500 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-50 text-[10px] font-mono font-bold text-slate-500 pointer-events-none mt-0.5 border border-slate-150">
              {isRtl ? (index + 1).toLocaleString('ar-SA') : index + 1}
            </span>
            <span>{inst}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// 8. DEVICE ANIMATION PANEL CHANGER
interface DeviceAnimationPanelProps {
  mode: 'temp' | 'bp' | 'spo2' | 'ecg' | 'scale';
  isReading: boolean;
  pulsePhase?: number;
}

export function DeviceAnimationPanel({ mode, isReading }: DeviceAnimationPanelProps) {
  return (
    <div className="relative w-full h-[260px] flex items-center justify-center bg-white rounded-3xl border border-slate-100 shadow-[0_12px_36px_rgba(15,139,141,0.04)] p-6 overflow-hidden">
      
      {/* Dynamic Laser sweeping lines for cool medical diagnostic feel */}
      {isReading && (
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#0F8B8D] to-transparent opacity-65 medical-scanner-line z-10"></div>
      )}

      {/* Decorative pulse grid overlay in backend */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1.5px)] [background-size:16px_16px] opacity-50"></div>

      <AnimatePresence mode="wait">
        
        {/* TEMPERATURE EAR PROBE */}
        {mode === 'temp' && (
          <motion.div
            key="temp-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <div className="relative flex items-center justify-center h-32 w-32 mb-4">
              <AnimatePresence>
                {isReading && (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "easeOut" }}
                    className="absolute h-24 w-24 rounded-full bg-[#EAF8F8] border border-[#0F8B8D]/20"
                  />
                )}
              </AnimatePresence>
              <div className="relative rounded-3xl bg-slate-50 border border-slate-100 p-5 shadow-inner">
                <Thermometer className={`h-16 w-16 text-[#0F8B8D] ${isReading ? 'animate-bounce-slow text-teal-650' : ''}`} />
              </div>
            </div>
            <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest text-center">
              {isReading ? 'SENSING INFRARED PROBE CARRIER...' : 'LEPU EAR TEMPO PROBE IDLE'}
            </p>
          </motion.div>
        )}

        {/* BLOOD PRESSURE CUFF INFLATING */}
        {mode === 'bp' && (
          <motion.div
            key="bp-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center w-full max-w-xs"
          >
            <div className="relative w-full h-32 mb-4 flex items-center justify-center">
              {/* Cuff inflation visualization */}
              <div className="relative w-48 h-20 rounded-2xl bg-slate-50 border border-slate-150 flex items-center justify-between px-6 overflow-hidden">
                <div className="absolute inset-0 bg-[#3A86FF]/5 animate-pulse"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono font-bold text-slate-400">CUFF INFLATION</span>
                  <span className="text-xl font-mono font-black text-[#3A86FF] font-bold">148 <span className="text-[10px] text-slate-450 font-normal">mmHg</span></span>
                </div>
                <div className="relative flex items-center justify-center">
                  {/* Pneumatic pumping wave ripples */}
                  {isReading ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="h-10 w-10 rounded-full border border-[#3A86FF]/20 bg-[#3A86FF]/10 flex items-center justify-center"
                    >
                      <Activity className="h-5 w-5 text-[#3A86FF]" />
                    </motion.div>
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-white border border-slate-150 flex items-center justify-center text-slate-400">
                      <Check className="h-5 w-5 text-[#22C55E]" />
                    </div>
                  )}
                </div>
              </div>
            </div>
            <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest text-center">
              {isReading ? 'Pneumatic Cuff Inflating and Listening...' : 'Pneumatic Release Done'}
            </p>
          </motion.div>
        )}

        {/* OXIMETER FINGER PLACEMENT */}
        {mode === 'spo2' && (
          <motion.div
            key="spo2-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <div className="relative flex items-center justify-center h-32 w-32 mb-4">
              <span className="absolute h-28 w-28 rounded-full bg-[#EAF8F8] border border-[#0F8B8D]/15 animate-pulse"></span>
              
              {/* Laser pulsing effect */}
              {isReading && (
                <div className="absolute h-3 w-3 bg-rose-500 rounded-full blur-sm animate-ping"></div>
              )}

              <div className="relative rounded-3xl bg-slate-50 border border-slate-100 p-6 shadow-inner">
                <Heart className={`h-12 w-12 text-[#0f8b8d] ${isReading ? 'clinical-pulse' : ''}`} />
              </div>
            </div>
            
            <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest text-center">
              {isReading ? 'Transmitting O2 Photometric waves/IR...' : 'SpO2 Sensor Standby'}
            </p>
          </motion.div>
        )}

        {/* ECG WAVEFORM LABELS */}
        {mode === 'ecg' && (
          <motion.div
            key="ecg-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center w-full"
          >
            {/* Minimal hospital monitor screen decoration */}
            <div className="w-full max-w-xs rounded-2xl bg-slate-900 p-4 border border-slate-800 shadow-inner mb-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
                  <span className="font-mono text-[9px] text-rose-400 font-bold">HR MONITOR</span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">TRACE LIVE</span>
              </div>
              <div className="h-10 flex items-center justify-around border-t border-slate-800 pt-2 text-center">
                <div>
                  <div className="text-[8px] text-slate-400 font-bold uppercase">GAIN</div>
                  <div className="text-[11px] font-mono text-slate-300 font-semibold font-bold">x1.0</div>
                </div>
                <div>
                  <div className="text-[8px] text-slate-400 font-bold uppercase">SWEEP</div>
                  <div className="text-[11px] font-mono text-slate-300 font-semibold font-bold">25mm/s</div>
                </div>
                <div>
                  <div className="text-[8px] text-slate-400 font-bold uppercase">FILTER</div>
                  <div className="text-[11px] font-mono text-slate-300 font-semibold font-bold">L-PF</div>
                </div>
              </div>
            </div>
            <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest text-center">
              {isReading ? 'SAMPLING CARDIOELECTRO COUPLING...' : 'ECG TRACE RECORDED'}
            </p>
          </motion.div>
        )}

        {/* SCALE & COMPOSITION */}
        {mode === 'scale' && (
          <motion.div
            key="scale-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <div className="relative flex items-center justify-center h-32 w-44 mb-4">
              {/* Intelligent body composite impedance plate simulation */}
              <div className="w-40 h-24 rounded-2xl bg-slate-50 border-2 border-slate-150 flex items-center justify-around p-3">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                    <span className="text-[9px] font-mono font-bold text-slate-400">LEFT</span>
                  </div>
                </div>
                <div className="w-[1px] h-full bg-slate-150"></div>
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                    <span className="text-[9px] font-mono font-bold text-slate-400">RIGHT</span>
                  </div>
                </div>
              </div>

              {isReading && (
                <motion.div
                  initial={{ width: 0, opacity: 0.8 }}
                  animate={{ width: '100%', opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="absolute h-0.5 bg-[#0F8B8D] max-w-[140px]"
                />
              )}
            </div>
            <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest text-center">
              {isReading ? 'SENSING BIA LEADING MATRIX...' : 'SCALE SENSOR STANDBY'}
            </p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

// 9. HEALTH SUMMARY CARD REPORT (For welcome and final success recap)
interface HealthSummaryCardProps {
  label: string;
  value: string;
  subValue?: string;
  icon: ReactNode;
}

export function HealthSummaryCard({
  label,
  value,
  subValue,
  icon
}: HealthSummaryCardProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_20px_rgba(0,0,0,0.015)]">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-[#0F8B8D] border border-slate-100 shadow-none">
          {icon}
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block leading-none mb-1">{label}</span>
          <span className="text-sm font-black text-[#1E293B]">{value}</span>
        </div>
      </div>
      {subValue && (
        <span className="rounded-lg bg-slate-50 border border-slate-100 px-2 py-0.5 text-xs font-mono font-bold text-slate-500">
          {subValue}
        </span>
      )}
    </div>
  );
}
