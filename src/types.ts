export type Language = 'en' | 'ar';

export type ScreenId =
  | 'SPLASH'
  | 'LANG_SELECT'
  | 'PATIENT_ID'
  | 'OTP_VERIFY'
  | 'WELCOME'
  | 'HOW_IT_WORKS'
  | 'TEMPERATURE'
  | 'BLOOD_PRESSURE'
  | 'SPO2'
  | 'ECG'
  | 'BODY_COMPOSITION'
  | 'DATA_SYNC'
  | 'SUCCESS'
  | 'THANK_YOU';

export interface PatientInfo {
  nationalId: string;
  appointmentId: string;
  nameEn: string;
  nameAr: string;
  doctorEn: string;
  doctorAr: string;
  departmentEn: string;
  departmentAr: string;
  timeSlot: string;
}

export interface LepuDeviceState {
  isBluetoothPaired: boolean;
  connectionStatus: 'disconnected' | 'pairing' | 'connected';
  batteryLevel: number; // percentage
  signalQuality: number; // percentage (85-100)
  activeMode: 'idle' | 'temp' | 'bp' | 'spo2' | 'ecg' | 'scale';
}

export interface VitalsMeasurement {
  temperature: number;
  bpSys: number;
  bpDia: number;
  bpPulse: number;
  spo2: number;
  spo2Pulse: number;
  ecgHeartRate: number;
  ecgRhythmEn: string;
  ecgRhythmAr: string;
  weight: number;
  bmi: number;
  bodyFat: number;
  muscleMass: number;
  bodyWater: number;
}
