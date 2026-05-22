import { 
  Sliders, ToggleLeft, ToggleRight, Radio, Battery, Wifi, Flame, Activity, Zap
} from 'lucide-react';
import { LepuDeviceState, VitalsMeasurement, Language } from '../types';

interface DeviceSimulationPanelProps {
  deviceState: LepuDeviceState;
  vitals: VitalsMeasurement;
  onDeviceUpdate: (updater: Partial<LepuDeviceState>) => void;
  onVitalsUpdate: (updater: Partial<VitalsMeasurement>) => void;
  lang: Language;
}

export function DeviceSimulationPanel({
  deviceState,
  vitals,
  onDeviceUpdate,
  onVitalsUpdate,
  lang
}: DeviceSimulationPanelProps) {
  const isRtl = lang === 'ar';

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm text-slate-800 font-sans text-xs" id="device-simulation-panel">
      <div className={`flex items-center gap-2 pb-3 mb-3 border-b border-slate-100 ${isRtl ? 'flex-row-reverse' : ''}`}>
        <Sliders className="h-4.5 w-4.5 text-medical-teal" />
        <span className="font-extrabold text-[#1E293B] text-sm uppercase tracking-wider">
          {lang === 'en' ? 'Lepu PC-303 Smart Device Rig' : 'لوحة محاكاة أجهزة ليبو الطبية'}
        </span>
      </div>

      <div className="space-y-4">
        
        {/* Connection Toggle & Stats */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            {lang === 'en' ? 'Hardware Core Status' : 'حالة الاتصال المباشر بالهاردوير'}
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                const isConnected = deviceState.connectionStatus === 'connected';
                onDeviceUpdate({
                  connectionStatus: isConnected ? 'disconnected' : 'connected',
                  isBluetoothPaired: !isConnected
                });
              }}
              className={`flex-1 rounded-xl py-1.5 px-3 font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                deviceState.connectionStatus === 'connected'
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-600'
                  : 'bg-rose-50 border-rose-100 text-rose-600'
              }`}
            >
              <Zap className="h-3 w-3" />
              <span>
                {deviceState.connectionStatus === 'connected' 
                  ? (lang === 'en' ? 'Simulate Disconnect' : 'فصل الجهاز')
                  : (lang === 'en' ? 'Simulate Connect' : 'توصيل الافتراضي')}
              </span>
            </button>
          </div>
        </div>

        {/* Temperature Sliders */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[10px]">
            <span className="font-bold text-slate-500 tracking-wide uppercase">
              {lang === 'en' ? 'Simulated Body Temperature' : 'درجة حرارة الجسم'}
            </span>
            <span className="font-mono text-medical-teal font-extrabold text-xs">{vitals.temperature}°C</span>
          </div>
          <input
            type="range"
            min="35.0"
            max="40.0"
            step="0.1"
            value={vitals.temperature}
            onChange={(e) => onVitalsUpdate({ temperature: parseFloat(e.target.value) })}
            className="w-full accent-medical-teal h-1.5 bg-slate-100 rounded-lg cursor-ew-resize"
          />
          <div className="flex justify-between text-[8px] text-slate-400 text-right">
            <span>35°C (Hypo)</span>
            <span>37°C (Normal)</span>
            <span>40°C (Fever)</span>
          </div>
        </div>

        {/* Blood Pressure Sliders */}
        <div className="space-y-2 pt-1 border-t border-slate-100">
          <div className="flex justify-between items-center text-[10px]">
            <span className="font-bold text-slate-500 tracking-wide uppercase">
              {lang === 'en' ? 'Systolic (SYS) / Diastolic (DIA)' : 'ضغط انقباضي / انبساطي'}
            </span>
            <span className="font-mono text-clinical-blue font-extrabold text-xs">
              {vitals.bpSys}/{vitals.bpDia} mmHg
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[8px] text-slate-400 block mb-0.5">SYS</span>
              <input
                type="range"
                min="90"
                max="180"
                step="1"
                value={vitals.bpSys}
                onChange={(e) => onVitalsUpdate({ bpSys: parseInt(e.target.value) })}
                className="w-full accent-clinical-blue h-1 bg-slate-100 rounded-lg cursor-ew-resize"
              />
            </div>
            <div>
              <span className="text-[8px] text-slate-400 block mb-0.5">DIA</span>
              <input
                type="range"
                min="60"
                max="110"
                step="1"
                value={vitals.bpDia}
                onChange={(e) => onVitalsUpdate({ bpDia: parseInt(e.target.value) })}
                className="w-full accent-clinical-blue h-1 bg-slate-100 rounded-lg cursor-ew-resize"
              />
            </div>
          </div>
        </div>

        {/* SpO2 Oxygenation slider */}
        <div className="space-y-1.5 pt-1 border-t border-slate-100">
          <div className="flex justify-between items-center text-[10px]">
            <span className="font-bold text-slate-500 tracking-wide uppercase">
              {lang === 'en' ? 'Oxygen saturation SpO₂' : 'تشبع الأكسجين الطرفي'}
            </span>
            <span className="font-mono text-emerald-600 font-extrabold text-xs">{vitals.spo2}%</span>
          </div>
          <input
            type="range"
            min="88"
            max="100"
            step="1"
            value={vitals.spo2}
            onChange={(e) => onVitalsUpdate({ spo2: parseInt(e.target.value) })}
            className="w-full accent-emerald-500 h-1.5 bg-slate-100 rounded-lg cursor-ew-resize"
          />
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>&lt;92% (Hypoxia)</span>
            <span>98-100% (Excellent)</span>
          </div>
        </div>

        {/* Scale weight slider */}
        <div className="space-y-1.5 pt-1 border-t border-slate-100">
          <div className="flex justify-between items-center text-[10px]">
            <span className="font-bold text-slate-500 tracking-wide uppercase">
              {lang === 'en' ? 'Step Scale Weight' : 'محاكاة وزن المريض'}
            </span>
            <span className="font-mono text-yellow-600 font-extrabold text-xs">{vitals.weight} kg</span>
          </div>
          <input
            type="range"
            min="45.0"
            max="120.0"
            step="0.1"
            value={vitals.weight}
            onChange={(e) => {
              const wt = parseFloat(e.target.value);
              const bmi = parseFloat((wt / (1.75 * 1.75)).toFixed(1)); // assuming 1.75m height
              onVitalsUpdate({ weight: wt, bmi: bmi });
            }}
            className="w-full accent-yellow-500 h-1.5 bg-slate-100 rounded-lg cursor-ew-resize"
          />
        </div>

        {/* Battery level slider */}
        <div className="space-y-1 pt-1 border-t border-slate-100 flex justify-between items-center text-[10px]">
          <span className="font-bold text-slate-500 tracking-wide uppercase">
            {lang === 'en' ? 'Battery Rig' : 'رقم طاقة البطارية'}
          </span>
          <div className="flex items-center gap-1 text-slate-700">
            <button
              onClick={() => onDeviceUpdate({ batteryLevel: Math.max(10, deviceState.batteryLevel - 15) })}
              className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 font-bold"
            >
              -15%
            </button>
            <span className="font-mono font-bold px-1">{deviceState.batteryLevel}%</span>
            <button
              onClick={() => onDeviceUpdate({ batteryLevel: Math.min(100, deviceState.batteryLevel + 15) })}
              className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 font-bold"
            >
              +15%
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
