import { ScreenId } from '../types';

export interface TranslationSet {
  hospitalName: string;
  poweredBy: string;
  selfCheckIn: string;
  assistantHeader: string;
  startBtn: string;
  continueBtn: string;
  backBtn: string;
  beginBtn: string;
  finishBtn: string;
  skipBtn: string;
  retryBtn: string;
  secRemaining: string;
  verifying: string;
  connected: string;
  disconnected: string;
  pairing: string;
  status: string;
  battery: string;
  signal: string;

  // Screen-specific
  splash: {
    title: string;
    subtitle: string;
  };
  langSelect: {
    title: string;
    subtitle: string;
    enCard: string;
    arCard: string;
  };
  patientId: {
    title: string;
    subtitle: string;
    patientIdLabel: string;
    appointmentIdLabel: string;
    placeholderId: string;
    placeholderAppt: string;
    errorRequired: string;
    keypadClear: string;
    keyboardToggle: string;
  };
  otp: {
    title: string;
    subtitle: string;
    sentTo: string;
    loadingText: string;
    successMessage: string;
    errorInvalid: string;
  };
  welcome: {
    title: string;
    subtitle: string;
    greeting: string;
    doctor: string;
    department: string;
    time: string;
    remainSeated: string;
    summaryTitle: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    stepPulse: string;
    cards: {
      temp: string;
      tempDesc: string;
      bp: string;
      bpDesc: string;
      spo2: string;
      spo2Desc: string;
      ecg: string;
      ecgDesc: string;
      body: string;
      bodyDesc: string;
    };
  };
  temperature: {
    title: string;
    subtitle: string;
    instructions: string[];
    connecting: string;
    liveSensor: string;
    success: string;
    importantNotes: string;
  };
  bloodPressure: {
    title: string;
    subtitle: string;
    sys: string;
    dia: string;
    pulse: string;
    cuffInflation: string;
    instructions: string[];
    classification: string;
    normalRange: string;
  };
  spo2: {
    title: string;
    subtitle: string;
    oxygenLevel: string;
    pulseEn: string;
    instructions: string[];
    warningNailPolish: string;
    warningMotion: string;
  };
  ecg: {
    title: string;
    subtitle: string;
    rhythm: string;
    normalSinus: string;
    secondsText: string;
    tabs: {
      palm: string;
      chest: string;
      leg: string;
    };
    instructions: string[];
  };
  bodyComp: {
    title: string;
    subtitle: string;
    weight: string;
    bmi: string;
    bodyFat: string;
    muscleMass: string;
    water: string;
    instructions: string[];
    classification: string;
  };
  dataSync: {
    title: string;
    subtitle: string;
    connectingFhir: string;
    securingChannel: string;
    uploadingVitals: string;
    syncSuccess: string;
    successDesc: string;
    checklist: {
      temp: string;
      bp: string;
      spo2: string;
      ecg: string;
      body: string;
    };
  };
  success: {
    title: string;
    subtitle: string;
    message: string;
    guidenceTitle: string;
    department: string;
    room: string;
  };
  thankYou: {
    title: string;
    subtitle: string;
    brandingMessage: string;
    resetMessage: string;
  };
}

export const translations: Record<'en' | 'ar', TranslationSet> = {
  en: {
    hospitalName: "Al Salama Hospital",
    poweredBy: "Powered by GOQii HealthEngage",
    selfCheckIn: "Self Check-In Vitals",
    assistantHeader: "Clinical Self Check-In",
    startBtn: "START HEALTH CHECK",
    continueBtn: "Continue",
    backBtn: "Back",
    beginBtn: "Begin Measurement",
    finishBtn: "Finish",
    skipBtn: "Skip Step",
    retryBtn: "Retry Calibration",
    secRemaining: "seconds remaining",
    verifying: "Verifying credentials...",
    connected: "Connected",
    disconnected: "Disconnected",
    pairing: "Pairing...",
    status: "Status",
    battery: "Battery",
    signal: "Signal",

    splash: {
      title: "Al Salama Kiosk",
      subtitle: "Smart Vitals Self Check-In Clinic",
    },
    langSelect: {
      title: "Select Language",
      subtitle: "Please select your preferred language to customize your medical check-in workflow",
      enCard: "English",
      arCard: "العربية",
    },
    patientId: {
      title: "Identify Patient",
      subtitle: "Please type in your Patient ID or National ID number & Appointment ID as listed on your appointment ticket.",
      patientIdLabel: "Patient ID / Iqama / National ID",
      appointmentIdLabel: "Appointment Number (Optional)",
      placeholderId: "e.g. 10984728",
      placeholderAppt: "e.g. APT-2026-9",
      errorRequired: "Please enter your ID number to proceed",
      keypadClear: "Clear",
      keyboardToggle: "Show On-screen Keyboard",
    },
    otp: {
      title: "OTP Verification",
      subtitle: "We have sent a 6-digit confirmation code code to your registered mobile ending in ****8989",
      sentTo: "Enter the code sent to your device",
      loadingText: "Authenticating security token with hospital HIS...",
      successMessage: "Verification Successful",
      errorInvalid: "Incorrect pin. Please enter any 6 digits to bypass.",
    },
    welcome: {
      title: "Patient Welcome",
      subtitle: "Confirm details before starting",
      greeting: "Welcome back, {name}!",
      doctor: "Assigned Physician",
      department: "Clinical Unit",
      time: "Scheduled Time",
      remainSeated: "Important Notice: Please remain seated, relaxed, and avoid talking during the measurements.",
      summaryTitle: "Check-in Summary",
    },
    howItWorks: {
      title: "Check-In Overview",
      subtitle: "We are going to measure 5 medical indicators in less than 2 minutes. Watch your prompt directions.",
      stepPulse: "Duration",
      cards: {
        temp: "Temperature",
        tempDesc: "Contactless infrared ear/forehead calibration. Takes 8 seconds.",
        bp: "Blood Pressure",
        bpDesc: "Smart inflating pressure cuff monitoring. Take slow, even deep breaths.",
        spo2: "SpO₂ Oximeter",
        spo2Desc: "Optoelectronic pulse measurement to measure oxygen saturation. Hold still.",
        ecg: "ECG Monitor",
        ecgDesc: "3-point hand/touch calibration reading sinus rhythms. Relax your wrists.",
        body: "Body Composition",
        bodyDesc: "Dual-frequency bioelectrical impedance weighing. Stand barefoot on electrodes.",
      },
    },
    temperature: {
      title: "Infrared Body Temperature",
      subtitle: "Sensing core arterial equivalent temperature",
      instructions: [
        "Ensure the probe is clean.",
        "Insert the ear thermometer gently into your right ear canal.",
        "Hold the device stable and press the start button.",
        "Wait for the indicator light to pulse green, confirming reading capture.",
      ],
      connecting: "Connecting to Lepu Ear Probe...",
      liveSensor: "Sensor Live Feedback",
      success: "Temperature Recorded Successfully!",
      importantNotes: "Ideal Range: 36.1°C to 37.2°C (97°F - 99°F). Avoid eating or running immediately before.",
    },
    bloodPressure: {
      title: "Blood Pressure & Pulse Monitor",
      subtitle: "Evaluating systolic and diastolic cardiac force",
      sys: "Systolic (SYS)",
      dia: "Diastolic (DIA)",
      pulse: "Pulse (PR)",
      cuffInflation: "Cuff Pressure Simulation",
      instructions: [
        "Slide your left arm through the inflated sleeve cuff.",
        "Position the cuff 2cm above your elbow, aligned with your heart.",
        "Sit upright and flat on your feet. Keep your hand completely flat and palm up.",
        "Breathe normally, do not talk, and wait for automatic pressure release.",
      ],
      classification: "Classification",
      normalRange: "Systolic < 120, Diastolic < 80 mmHg is normal.",
    },
    spo2: {
      title: "O₂ Saturation & Plethysmograph",
      subtitle: "Measuring blood oxygenation and vascular pulse waves",
      oxygenLevel: "SpO₂ Reading",
      pulseEn: "Pulse Rate",
      instructions: [
        "Insert your left index finger firmly into the photo-sensor terminal.",
        "Keep your finger stable and completely horizontal.",
        "Observe the dynamic plethysmogram pulse wave on screen.",
        "Wait until the signal indicator is steady for precise capture.",
      ],
      warningNailPolish: "Note: Bright nail polish or acrylics could distract laser sensor readings.",
      warningMotion: "Warning: Moving your arm abruptly may cause optical noise.",
    },
    ecg: {
      title: "Electrocardiogram Recording",
      subtitle: "Acquiring 30-second lead single-channel waveform",
      rhythm: "Rhythm Diagnostics",
      normalSinus: "Normal Sinus Rhythm",
      secondsText: "Seconds remaining",
      tabs: {
        palm: "Touch Palm-Sensor",
        chest: "Chest Lead-II",
        leg: "Lower Abdomen/Leg",
      },
      instructions: [
        "Rest both forearms flat on the integrated metal electrode grids of Lepu PC-303.",
        "Press your thumbs gently but firmly against the metallic touch contact terminals.",
        "Breathe in a steady, comfortable, non-forced rhythm.",
        "Refrain from swallowing, talking, or shifting your shoulders for 30 seconds.",
      ],
    },
    bodyComp: {
      title: "Body Composition & Scale",
      subtitle: "Acquiring body weight, body index parameters and fat content",
      weight: "Measured Weight",
      bmi: "Body Mass Index",
      bodyFat: "Overall Body Fat %",
      muscleMass: "Muscle Mass Status",
      water: "Lean Body Water %",
      instructions: [
        "Remove shoes, socks, and heavy outer garments to ensure accurate weighing.",
        "Step onto the silver metal electrodes of the smart scale.",
        "Distribute your body weight evenly and maintain an upright posture.",
        "Keep still until the weight locks and bio-impedance signals scan.",
      ],
      classification: "Weight Classification",
    },
    dataSync: {
      title: "FHIR Cloud Data Sync",
      subtitle: "Transmitting clinical telemetry package to hospital HIS and EMR",
      connectingFhir: "Initializing OAuth secure handshake session...",
      securingChannel: "Securing end-to-end telemetry channel (AES-256)...",
      uploadingVitals: "Uploading HL7/FHIR HL7 transaction bundles safely...",
      syncSuccess: "Cloud Synchronization Handshake Successful",
      successDesc: "Your vital readings have been permanently written to your Al Salama electronic medical records file.",
      checklist: {
        temp: "Temperature data validated and packaged",
        bp: "SYS/DIA blood pressure records authenticated",
        spo2: "O₂ saturation plethysmograph mapped to clinical logs",
        ecg: "ECG lead waveform vector array verified",
        body: "Bio-impedance body-composite metric bundle logged",
      },
    },
    success: {
      title: "Vitals Check-In Complete",
      subtitle: "Your reports are ready for clinical review",
      message: "Health Check Complete",
      guidenceTitle: "Clinic Appointment Board",
      department: "Cardiology Outpatient Clinic",
      room: "Room 203 — Second Floor",
    },
    thankYou: {
      title: "Thank You",
      subtitle: "Shukran / Thank you for using Al Salama Kiosk self care station",
      brandingMessage: "GOQii HealthEngage partners with Al Salama Hospital to improve patient care.",
      resetMessage: "The kiosk terminal will reset automatically back to home screen in 10 seconds...",
    },
  },
  ar: {
    hospitalName: "مستشفى السلامة",
    poweredBy: "بمشغل من جوكي هيلث إنكيج",
    selfCheckIn: "الخدمة الذاتية للفحص الطبي",
    assistantHeader: "الخدمة الذاتية الذكية للفحص مسبق الدخول",
    startBtn: "ابدأ الفحص الطبي الآن",
    continueBtn: "متابعة",
    backBtn: "الرجوع",
    beginBtn: "بدء القياس",
    finishBtn: "إنهاء الفحص",
    skipBtn: "تجاوز القياس",
    retryBtn: "إعادة المعايرة",
    secRemaining: "ثوانٍ متبقية",
    verifying: "تحقق جاري من تفاصيل المريض...",
    connected: "متصل بالبلوتوث",
    disconnected: "غير متصل",
    pairing: "جارٍ الاقتران...",
    status: "الحالة",
    battery: "البطارية",
    signal: "جودة الإشارة",

    splash: {
      title: "أكشاك السلامة الطبية",
      subtitle: "العيادة الذكية للخدمة الذاتية لقياس المؤشرات الحيوية",
    },
    langSelect: {
      title: "اختيار اللغة",
      subtitle: "يرجى تحديد لغتك المفضلة لتخصيص عملية التحقق والفحص الطبي الذكية الخاصة بك",
      enCard: "English (الإنجليزية)",
      arCard: "العربية",
    },
    patientId: {
      title: "التعريف بهوية المريض",
      subtitle: "برجاء كتابة رقم رقم الهوية الوطنية / رقم الإقامة ورقم موعدك كما هو مسجل في تذكرة الاستقبال.",
      patientIdLabel: "رقم المريض / الإقامة / الهوية الوطنية",
      appointmentIdLabel: "رقم الموعد (إختياري)",
      placeholderId: "مثال: ١٠٩٨٤٧٢٨",
      placeholderAppt: "مثال: APT-2026-9",
      errorRequired: "يرجى إدخال رقم الهوية الخاصة بك للمتابعة",
      keypadClear: "مسح الكلي",
      keyboardToggle: "عرض لوحة المفاتيح الافتراضية",
    },
    otp: {
      title: "رمز التحقق الثنائي (OTP)",
      subtitle: "أرسلنا رمز تحقق مكون من 6 أرقام إلى رقم الهاتف الجوال المقيد لدينا والمنتهي بـ ****8989",
      sentTo: "أدخل الرمز المكون من 6 أرقام المستلم",
      loadingText: "يجري مطابقة الرمز الأمني مع نظام معلومات المستشفى...",
      successMessage: "تم التحقق الأمني بنجاح",
      errorInvalid: "الرمز غير صحيح. يرجى كتابة أي 6 أرقام لتخطي المرحلة لمصلحة المريض.",
    },
    welcome: {
      title: "أهلاً بك عزيزي المريض",
      subtitle: "يرجى تأكيد بياناتك الطبية قبل بدء القياس",
      greeting: "مرحباً بك مجدداً، {name}!",
      doctor: "الطبيب المعالج والمشرف",
      department: "العيادة / القسم المختص",
      time: "وقت الموعد المثبت",
      remainSeated: "تنبيه هام ومستحب: يرجى البقاء جالساً ومسترخياً تماماً والتقليل من التحدث أثناء القياسات الطبية لضمان الدقة.",
      summaryTitle: "تفاصيل ملخص الدخول الدولي",
    },
    howItWorks: {
      title: "نظرة عامة على خطوات الفحص",
      subtitle: "سنقوم بقياس 5 مؤشرات حيوية رئيسية وصحية في أقل من دقيقتين. يرجى اتباع الإرشادات.",
      stepPulse: "المدة الزمنية القياسية",
      cards: {
        temp: "درجة الحرارة",
        tempDesc: "قياس عبر قناة الأذن بالأشعة تحت الحمراء. يستغرق ٨ ثوانٍ فقط لمعايرة الحرارة.",
        bp: "ضغط الدم والنبض",
        bpDesc: "سوار ضغط ذكي ومنتفخ ميكانيكياً. يرجى أخذ أنفاس هادئة ومنتظمة وبدون تشنج.",
        spo2: "نسبة الأكسجين في الدم",
        spo2Desc: "قياس ضوئي ضوئي يعتمد على جودة النبض والأكسجين الطرفي. ابق ثابتًا.",
        ecg: "تخطيط رصد القلب (ECG)",
        ecgDesc: "قراءة سريعة لاتجاهات ضربات القلب وإيقاعها عبر ملامسة الأقطاب المعدنية الحيوية.",
        body: "مكونات وكتلة الجسم",
        bodyDesc: "قياس الوزن ومؤشرات الدهون والكتلة العضلية والمائية بوقوف حافٍ على قطبي الميزان.",
      },
    },
    temperature: {
      title: "قياس حرارة الجسم بالأشعة تحت الحمراء",
      subtitle: "استشعار درجة الحرارة الشريانية الأساسية المكافئة",
      instructions: [
        "تأكد من نظافة مسبار قياس ترمومتر الأذن.",
        "ضع مستشعر ترمومتر الأذن برفق داخل قناة أذنك اليمنى.",
        "حافظ على ثبات رأسك واليد الحاملة واضغط على زر البدء.",
        "انتظر حتى يومض المؤشر باللون الأخضر ويصدر رنيناً للتأكيد بنجاح.",
      ],
      connecting: "جارٍ الاتصال بمسبار الأذن الذكي...",
      liveSensor: "ملاحظات الاستشعار المباشرة",
      success: "تم التقاط درجة الحرارة بنجاح!",
      importantNotes: "الدرجات المثالية: بين 36.1°م و 37.2°م. يرجى تجنب التدخين أو تناول المشروبات الساخنة قبل القياس.",
    },
    bloodPressure: {
      title: "مستشعر ضغط الدم ونبض الشرايين",
      subtitle: "تقييم القوة الانقباضية والانبساطية للقلب",
      sys: "الضغط الانقباضي (SYS)",
      dia: "الضغط الانبساطي (DIA)",
      pulse: "معدل النبض (PR)",
      cuffInflation: "مستوى نفخ سوار الذراع الذكي",
      instructions: [
        "قم بتمرير ذراعك الأيسر بالكامل داخل السوار المتسع المتاح.",
        "ضع السوار على ارتفاع 2 سم فوق منطقة الكوع وبمستوى قلبك تماماً.",
        "اجلس مستقيماً واجعل كلا قدميك مستوية على الأرض وراحة يدك ممدودة للأعلى.",
        "تنفس بشكل اعتيادي ومريح، تجنب التكلم أو الضحك لسلامة الحسابات.",
      ],
      classification: "تصنيف الضغط",
      normalRange: "مستوى طبيعي: الانقباضي أقل من 120، والانبساطي أقل من 80 ملم زئبقي.",
    },
    spo2: {
      title: "مستوى تشبع الأكسجين ونبض الأصابع",
      subtitle: "قياس مدى كفاءة تروية الدم والأكسجين في الأطراف",
      oxygenLevel: "نسبة الأكسجين SpO₂",
      pulseEn: "نبض القلب دقيقة",
      instructions: [
        "أدخل إصبع السبابة ليدك اليسرى جيداً داخل فتحة مستشعر الأكسجين الذكي.",
        "ابق يدك وإصبعك في مستوى هادئ ومستقيم بالكامل دون حراك.",
        "راقب الرسم البياني لموجات تدفق الدم على شاشة المراقبة.",
        "انتظر ريثما تثبت القراءات الضوئية للحصول على التقرير الصحيح.",
      ],
      warningNailPolish: "تنبيه هام: طلاء الأظافر اللامع أو الأظافر الصناعية قد يشتت أشعة الليزر في جهاز الاستشعار.",
      warningMotion: "تحذير: الحركة المفاجئة لليد الموصولة قد تسبب تشويشاً في جودة الصورة الطيفية للدم.",
    },
    ecg: {
      title: "تسجيل ورسم تخطيط القلب الكهربائي",
      subtitle: "التقاط مستمر أحادي القناة لنبض القلب لمدة ٣٠ ثانية ثنائية القطب",
      rhythm: "تشخيص انتظام النبض المبرمج",
      normalSinus: "نبض جيب فسيولوجي سليم",
      secondsText: "ثوانٍ متبقية للاكتمال",
      tabs: {
        palm: "استشعار ملامسة راحة اليد",
        chest: "قطب الصدر II",
        leg: "قطب منطقة الفخذ أو الساق",
      },
      instructions: [
        "ضع راحتي يديك الاثنتين مستويتين فوق الأقطاب المعدنية الفضية لجهاز Lepu PC-303.",
        "اضغط بإبهاميك برفق وثبات على الأقطاب السفلية الدائرية.",
        "تنفس بهدوء في وتيرة مستقرة ومريحة وغير مفتعلة.",
        "يرجى الامتناع عن البلع أو الحديث أو رفع الكتفين لضمان نظافة الإشارة الكهربائية.",
      ],
    },
    bodyComp: {
      title: "تحليل بنية ومكونات الجسم",
      subtitle: "معايرة الوزن الإجمالي ونسب الدهون والمياه والعضلات الأساسية",
      weight: "الوزن المسجل حالياً",
      bmi: "مؤشر كتلة الجسم BMI",
      bodyFat: "نسبة الدهون العامة %",
      muscleMass: "الحالة العضلية الهيكلية",
      water: "محتوى المياه الطرفية %",
      instructions: [
        "قم بإزالة الحذاء أو الجوارب والملابس الثقيلة لضمان صحة موازنة الوزن.",
        "اصعد فوق القطبين الفصيين الفضيين على سطح الميزان الذكي متباعد الاطراف.",
        "وزع وزنك بالتساوي وحافظ على وقوف مستقيم ونظر للأمام.",
        "ابق ثابتاً تماماً حتى ينقفل مؤشر الوزن وتكتمل التحاليل الكهربية الدقيقة.",
      ],
      classification: "تصنيف مؤشر الوزن للكتلة",
    },
    dataSync: {
      title: "مزامنة البيانات الصحية FHIR Cloud",
      subtitle: "إرسال وتوثيق حزمة القراءات الحيوية لنظام معلومات مستشفى السلامة والملف الطبي الموحد",
      connectingFhir: "بدء بروتوكول المصافحة الأمنية مع بنك معلومات المستشفى...",
      securingChannel: "تأمين معبر البيانات المشفر بالكامل بنظام AES-256 المتطور...",
      uploadingVitals: "تحميل الحزم المعيارية وفق صيغة HL7 / FHIR بنجاح وسلامة...",
      syncSuccess: "تمت مكملات مزامنة البيانات السحابية بنجاح تام",
      successDesc: "تم تسجيل كافة علاماتك الحيوية بشكل دائم وموثق في سجلك الطبي الإلكتروني لكي يطلع عليها طبيبك المعالج.",
      checklist: {
        temp: "تم التحقق من بيانات درجة الحرارة وتغليفها بروتوكولياً",
        bp: "تم تصديق قراءات الانقباض والانبساط لضغط الدم وحفظها",
        spo2: "تم ربط مخطط موجة الأكسجين بتقرير الفحوصات الدولي الخاص بك",
        ecg: "تم تدقيق مصفوفة موجة القلب لتخطيط الـ ECG وربطها بالملف",
        body: "تم تسجيل بيانات ميزان كتلة الجسم وبنيته في السجل بنجاح",
      },
    },
    success: {
      title: "اكتمل فحص العلامات الحيوية",
      subtitle: "حزمة تقاريرك جاهزة للمراجعة الطبية الفورية",
      message: "تم الفحص الطبي بنجاح",
      guidenceTitle: "لوحة التوجيه المباشر للمريض",
      department: "عيادة طب أمراض وجراحة القلب والأوعية",
      room: "عيادة ٢٠٣ — الدور الثاني",
    },
    thankYou: {
      title: "نشكر طيب زيارتكم وسعة وقتكم",
      subtitle: "شكراً لاستخدامكم محطة الخدمة الذاتية لقياس الحرارة والمستشعرات الذكية بمستشفى السلامة",
      brandingMessage: "تتعاون GOQii HealthEngage مع مستشفى السلامة لرفع جودة وكفاءة رعاية المرضى.",
      resetMessage: "سيعود جهاز الخدمة الذاتية للشاشة الرئيسية تلقائياً بعد ١٠ ثوانٍ للمريض التالي...",
    },
  },
};
