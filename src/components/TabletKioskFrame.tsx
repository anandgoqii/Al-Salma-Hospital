import { ReactNode } from 'react';
import { 
  Wifi, Battery, ShieldAlert, Cpu, Sparkles, AlertCircle, HelpCircle, Laptop
} from 'lucide-react';
import { Language } from '../types';

interface TabletKioskFrameProps {
  children: ReactNode;
  lang: Language;
}

export function TabletKioskFrame({ children, lang }: TabletKioskFrameProps) {
  const isRtl = lang === 'ar';

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-800 flex flex-col items-center justify-center p-2 md:p-6 uppercase-none" id="tablet-kiosk-simulation-root">
      
      {/* Decorative ambient background blur lights */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-teal-500/10 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full filter blur-[120px] pointer-events-none"></div>

      {/* Main Kiosk Container */}
      <div className="w-full max-w-6xl relative z-10 transition-all duration-300">
        
        {/* Physical Kiosk Mount / Chassis (Simulated) */}
        <div className="relative rounded-[36px] bg-slate-100 p-3 md:p-6 shadow-[0_32px_80px_rgba(15,139,141,0.06)] border border-slate-200 active:shadow-slate-300 transition-shadow">
          
          {/* Top Chassis Camera & Sensors */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-slate-200 rounded-b-xl flex items-center justify-center gap-2 px-3 border border-t-0 border-slate-200/50 z-20">
            {/* Camera */}
            <div className="h-2 w-2 rounded-full bg-slate-500 border border-slate-400"></div>
            {/* Infared scanner light */}
            <div className="h-1.5 w-1.5 rounded-full bg-[#fa5252] opacity-60 animate-pulse"></div>
            {/* Ambient sensor */}
            <div className="h-1 w-5 rounded bg-slate-300"></div>
          </div>

          {/* Touchscreen Inner Bezel */}
          <div className="relative bg-[#FAFAFA] rounded-[28px] overflow-hidden border border-slate-200 aspect-[16/10] flex flex-col shadow-inner">
            
            {/* Simulated Android/Kiosk Touch OS Top Status Bar */}
            <div className="h-7 w-full bg-slate-50 px-5 flex items-center justify-between text-[10px] font-mono font-medium text-slate-400 border-b border-slate-200 z-10">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                <span className="font-bold tracking-tight text-slate-500">
                  {lang === 'en' ? 'KIOSK-03-JEDDAH // SECURE' : 'كشك-٠٣-جدة // آمن'}
                </span>
              </div>

              {/* Status bar icons */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-slate-500 text-[9px] bg-slate-100 px-1.5 py-0.5 rounded border border-slate-205">
                  <Cpu className="h-2.5 w-2.5 text-[#0F8B8D]" />
                  <span>ANDROID 14 KIOSK CLIENT</span>
                </div>
                <div className="flex items-center gap-1">
                  <Wifi className="h-3 w-3 text-[#0F8B8D]" />
                  <span className="text-slate-500 font-bold">5G</span>
                </div>
                <div className="flex items-center gap-1">
                  <Battery className="h-3 w-3 text-emerald-500" />
                  <span className="text-slate-500 font-bold">100%</span>
                </div>
              </div>
            </div>

            {/* Application Screen Container */}
            <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden relative bg-white">
              {children}
            </div>

            {/* Bottom Touch OS Safebar */}
            <div className="h-8 w-full bg-slate-50 flex items-center justify-center border-t border-slate-200 text-[10px] text-slate-400 font-sans tracking-wide">
              <div className="flex items-center gap-5">
                <span>◀</span>
                <span className="h-2.5 w-6 rounded-full bg-slate-350 hover:bg-slate-450 transition-all cursor-pointer"></span>
                <span>⬡</span>
              </div>
            </div>

          </div>

          {/* Subtle branding or notification at physical base frame */}
          <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold text-slate-400 px-5 relative z-10 font-mono">
            <div className="flex items-center gap-2">
              <Laptop className="h-3.5 w-3.5 text-[#0F8B8D]" />
              <span>AL SALAMA SMART VISITS SCREEN REC // LOBBY FRONT KIOSK</span>
            </div>
            <div>
              <span className="text-slate-400">JEDDAH-KIOSK CLIENT V3.12</span>
            </div>
          </div>

        </div>

        {/* Small aesthetic instructional note debajo of screen */}
        <div className="mt-4 text-center">
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            {lang === 'en' 
              ? 'This is an interactive hospital-grade medical device check-in simulator running in secure landscape configuration. Pair devices to simulate continuous live readings.'
              : 'هذا مجاوب تفاعلي مخصص لمحاكاة التسجيل الذاتي بالعيادة الطبية بمستشفى السلامة بجدة. يدعم البلوتوث الذاتي للأجهزة.'}
          </p>
        </div>

      </div>
    </div>
  );
}
