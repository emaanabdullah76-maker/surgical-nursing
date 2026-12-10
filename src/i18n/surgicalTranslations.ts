export type AppLanguage = 'en' | 'ku';

export interface SurgicalTranslationSet {
  nav: {
    brand: string;
    home: string;
    mainPortalHome: string;
    surgicalRotation: string;
    medicalRotation: string;
    startSurgical: string;
    newPatient: string;
    navAriaLabel: string;
    toggleAriaLabel: string;
  };
  home: {
    universityHeader: string;
    emblemAria: string;
    portalSubtitle: string;
    title: string;
    subtitle: string;
    stage2Section: string;
    stage2Badge: string;
    stage3Section: string;
    stage3Badge: string;
    surgicalTitle: string;
    surgicalDesc: string;
    surgicalMeta: string;
    medicalTitle: string;
    medicalDesc: string;
    medicalMeta: string;
    pediatricTitle: string;
    pediatricDesc: string;
    pediatricMeta: string;
    maternityTitle: string;
    maternityDesc: string;
    maternityMeta: string;
    savedDraft: string;
    clear: string;
    resume: string;
    footer: string;
    devContact: string;
    devModalTitle: string;
    devName: string;
    devRole: string;
    devFbLabel: string;
    close: string;
  };
  dialogs: {
    resetTitle: string;
    resetDescription: string;
    cancel: string;
    clearReset: string;
  };
  step1: {
    progressText: string;
    progressAria: string;
    newPatientBtn: string;
    cardTitle: string;
    cardSubtitle: string;
    student: string;
    studentPlaceholder: string;
    bannedStudentError: string;
    examiner: string;
    examinerPlaceholder: string;
    rotation: string;
    rotationPlaceholder: string;
    ward: string;
    wardPlaceholder: string;
    patientName: string;
    patientNamePlaceholder: string;
    ageSex: string;
    agePlaceholder: string;
    ageAria: string;
    sexAria: string;
    sexOptions: Record<'Male' | 'Female', string>;
    dob: string;
    occupation: string;
    occupationPlaceholder: string;
    place: string;
    placePlaceholder: string;
    mrn: string;
    mrnPlaceholder: string;
    patientId: string;
    patientIdPlaceholder: string;
    dateTime: string;
    dateAria: string;
    timeAria: string;
    bloodGroup: string;
    bloodGroupAria: string;
    sourceReliability: string;
    sourceAria: string;
    sourceOptions: Record<'Primary (Patient)' | 'Secondary (Other)', string>;
    reliabilityPlaceholder: string;
    reliabilityAria: string;
    secondarySourcePlaceholder: string;
    secondarySourceAria: string;
    ccTitle: string;
    ccPlaceholder: string;
    hpiTitle: string;
    hpiPlaceholder: string;
    homeBtn: string;
    saveNextBtn: string;
  };
  step2: {
    progressText: string;
    progressAria: string;
    pmhTitle: string;
    selectedCountSuffix: string;
    pmhConditions: Record<string, string>;
    otherLabel: string;
    otherPlaceholder: string;
    pshTitle: string;
    procedureNumber: string;
    remove: string;
    procedureLabel: string;
    procedurePlaceholder: string;
    yearLabel: string;
    yearPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    addProcedure: string;
    medsTitle: string;
    medicationNumber: string;
    medNameLabel: string;
    medNamePlaceholder: string;
    doseLabel: string;
    dosePlaceholder: string;
    freqLabel: string;
    freqPlaceholder: string;
    routeLabel: string;
    routes: Record<'Oral' | 'IV' | 'IM' | 'SC' | 'Topical' | 'Other', string>;
    customRoutePlaceholder: string;
    customRouteAria: string;
    addMedication: string;
    allergiesTitle: string;
    allergyNumber: string;
    allergenLabel: string;
    allergenCategories: Record<'Meds' | 'Food' | 'Env' | 'Other', string>;
    allergenPlaceholder: string;
    reactionLabel: string;
    reactionBulletPlaceholder: string;
    removeBulletAria: string;
    addBullet: string;
    reactionNotePlaceholder: string;
    addAllergy: string;
    backBtn: string;
    saveNextBtn: string;
  };
  step3: {
    progressText: string;
    progressAria: string;
    fhTitle: string;
    mother: string;
    motherPlaceholder: string;
    father: string;
    fatherPlaceholder: string;
    siblings: string;
    siblingsPlaceholder: string;
    notable: string;
    notablePlaceholder: string;
    shTitle: string;
    tobacco: string;
    tobaccoPlaceholder: string;
    alcohol: string;
    alcoholPlaceholder: string;
    illicitDrugs: string;
    illicitDrugsPlaceholder: string;
    occupHome: string;
    occupHomePlaceholder: string;
    rosTitle: string;
    rosSubtitle: string;
    positiveCountSuffix: string;
    rosCategories: Record<string, string>;
    rosSymptoms: Record<string, string>;
    rosNotesLabel: string;
    rosNotesPlaceholder: string;
    backBtn: string;
    savingBtn: string;
    completeBtn: string;
  };
  pdf: {
    topSubtitle: string;
    topTitle: string;
    allRotations: string;
    ready: string;
    downloadedPrefix: string;
    printFallbackMsg: string;
    reportAriaLabel: string;
    reportBannerTitle: string;
    identificationTitle: string;
    section1Title: string;
    section2Title: string;
    section3Title: string;
    section4Title: string;
    section5Title: string;
    section6Title: string;
    section7Title: string;
    section8Title: string;
    section9Title: string;
    pshHeaders: {
      procedure: string;
      year: string;
      notes: string;
    };
    medHeaders: {
      name: string;
      dose: string;
      freq: string;
      route: string;
    };
    allergyHeaders: {
      allergenCategory: string;
      reactionNotes: string;
    };
    rosNotesPrefix: string;
    attributionOrg: string;
    attributionDev: string;
    attributionFb: string;
    attributionMotto: string;
    editBtn: string;
    printBtn: string;
    generatingBtn: string;
    downloadBtn: string;
  };
}

export const SURGICAL_TRANSLATIONS: Record<AppLanguage, SurgicalTranslationSet> = {
  en: {
    nav: {
      brand: 'University of Raparin — College of Nursing',
      home: 'Home',
      mainPortalHome: '← Home',
      surgicalRotation: 'Surgical Rotation',
      medicalRotation: 'Medical Rotation',
      startSurgical: 'Start Surgical',
      newPatient: 'New Patient',
      navAriaLabel: 'Clinical Rotations',
      toggleAriaLabel: 'Switch language',
    },
    home: {
      universityHeader: 'University of Raparin — College of Nursing',
      emblemAria: 'University of Raparin — College of Nursing Emblem',
      portalSubtitle: 'Clinical Assessment Portal · Stage 2 & Stage 3',
      title: 'Clinical Assessment Portal',
      subtitle: 'Select your stage and clinical rotation to begin',
      stage2Section: '2nd Stage · Adult Clinic',
      stage2Badge: 'Stage 2',
      stage3Section: '3rd Stage · Pediatric & Maternal Clinics',
      stage3Badge: 'Stage 3',
      surgicalTitle: 'Surgical Rotation',
      surgicalDesc: '3-Step Surgical Clinical History, PSH & ROS',
      surgicalMeta: '3 Steps · History, PSH & Printable PDF',
      medicalTitle: 'Medical Rotation',
      medicalDesc: '9-Step Medical History, GCS, NEWS2 & Care Plan',
      medicalMeta: '9 Steps · Opens Medical Portal',
      pediatricTitle: 'Pediatric Nursing Clinic',
      pediatricDesc:
        '7-Step Pediatric History, Immunization, Milestones & Printable PDF',
      pediatricMeta: '7 Steps · Opens Pediatric Clinic',
      maternityTitle: 'Maternal & Neonatal Clinic',
      maternityDesc:
        '8-Step Antenatal History, Obstetric Assessment & Printable PDF',
      maternityMeta: '8 Steps · Opens Maternity Clinic',
      savedDraft: 'Saved draft',
      clear: 'Clear',
      resume: 'Resume',
      footer: 'Developed by Ab Emaan · College of Engineering',
      devContact: 'Developer Contact',
      devModalTitle: 'Developer Info',
      devName: 'Ab Emaan',
      devRole: 'Software Engineering Student • College of Engineering',
      devFbLabel: 'Facebook — Ab Emaan',
      close: 'Close',
    },
    dialogs: {
      resetTitle: 'Start New Surgical Patient?',
      resetDescription:
        "This will clear the current patient's Surgical history draft across Steps 1–3.",
      cancel: 'Cancel',
      clearReset: 'Clear & Reset',
    },
    step1: {
      progressText: 'Surgical · Step 1 of 3 · History & HPI',
      progressAria: 'Surgical rotation progress: Step 1 of 3',
      newPatientBtn: '↻ New Patient',
      cardTitle: 'Clinical Header & Patient Info',
      cardSubtitle: 'Surgical Clinical History',
      student: 'Student',
      studentPlaceholder: 'Student full name',
      bannedStudentError: 'Invalid student name. Please enter your full registered name.',
      examiner: 'Examiner',
      examinerPlaceholder: 'Dr. Name',
      rotation: 'Rotation',
      rotationPlaceholder: 'e.g., General Surgery',
      ward: 'Ward',
      wardPlaceholder: 'e.g., Ward A',
      patientName: 'Patient Name',
      patientNamePlaceholder: 'Enter patient full name',
      ageSex: 'Age / Sex',
      agePlaceholder: 'Age',
      ageAria: 'Age',
      sexAria: 'Sex',
      sexOptions: {
        Male: 'Male',
        Female: 'Female',
      },
      dob: 'DOB',
      occupation: 'Occupation',
      occupationPlaceholder: 'e.g., Teacher',
      place: 'Place',
      placePlaceholder: 'e.g., Rania',
      mrn: 'MRN',
      mrnPlaceholder: 'e.g., SRG-204',
      patientId: 'ID',
      patientIdPlaceholder: 'e.g., 1048',
      dateTime: 'Date / Time',
      dateAria: 'Date',
      timeAria: 'Time',
      bloodGroup: 'Blood Group',
      bloodGroupAria: 'Blood Group',
      sourceReliability: 'Source / Reliability',
      sourceAria: 'History Source',
      sourceOptions: {
        'Primary (Patient)': 'Primary (Patient)',
        'Secondary (Other)': 'Secondary (Other)',
      },
      reliabilityPlaceholder: 'Reliability (e.g., Good)',
      reliabilityAria: 'Reliability',
      secondarySourcePlaceholder: 'Specify secondary source (e.g., Family member, Medical chart)...',
      secondarySourceAria: 'Secondary source details',
      ccTitle: 'Chief Complaint (CC)',
      ccPlaceholder: "Enter patient's chief complaint...",
      hpiTitle: 'History of Present Illness (HPI)',
      hpiPlaceholder: 'Describe onset, duration, progression, and relevant details...',
      homeBtn: 'Home',
      saveNextBtn: 'Save & Next',
    },
    step2: {
      progressText: 'Surgical · Step 2 of 3 · Medical, Surgical & Meds',
      progressAria: 'Surgical rotation progress: Step 2 of 3',
      pmhTitle: 'Past Medical History (PMH)',
      selectedCountSuffix: 'selected',
      pmhConditions: {
        Hypertension: 'Hypertension',
        Diabetes: 'Diabetes',
        'CAD / CHF': 'CAD / CHF',
        'Asthma/COPD': 'Asthma/COPD',
        CKD: 'CKD',
        'Liver Dis.': 'Liver Dis.',
        'Stroke/TIA': 'Stroke/TIA',
        Cancer: 'Cancer',
        'Thyroid Dis.': 'Thyroid Dis.',
      },
      otherLabel: 'Other',
      otherPlaceholder: 'Specify any other medical conditions...',
      pshTitle: 'Past Surgical History (PSH)',
      procedureNumber: 'Procedure #',
      remove: 'Remove',
      procedureLabel: 'Procedure',
      procedurePlaceholder: 'e.g., Appendectomy',
      yearLabel: 'Year',
      yearPlaceholder: 'e.g., 2021',
      notesLabel: 'Notes',
      notesPlaceholder: 'Detailed surgical notes, complications, hospital...',
      addProcedure: 'Add Procedure',
      medsTitle: 'Medications (Dose, Route, Freq)',
      medicationNumber: 'Medication #',
      medNameLabel: 'Medication Name',
      medNamePlaceholder: 'e.g., Ceftriaxone, Paracetamol...',
      doseLabel: 'Dose',
      dosePlaceholder: 'e.g., 1 g',
      freqLabel: 'Frequency',
      freqPlaceholder: 'e.g., BD / q12h',
      routeLabel: 'Route',
      routes: {
        Oral: 'Oral',
        IV: 'IV',
        IM: 'IM',
        SC: 'SC',
        Topical: 'Topical',
        Other: 'Other',
      },
      customRoutePlaceholder: 'Type custom route (e.g., PR, Nebulized)...',
      customRouteAria: 'Custom medication route',
      addMedication: 'Add Medication',
      allergiesTitle: 'Allergies & Intolerances',
      allergyNumber: 'Allergy #',
      allergenLabel: 'Allergen',
      allergenCategories: {
        Meds: 'Meds',
        Food: 'Food',
        Env: 'Env',
        Other: 'Other',
      },
      allergenPlaceholder: 'Enter allergen name (e.g., Penicillin, Peanuts)...',
      reactionLabel: 'Reaction',
      reactionBulletPlaceholder: 'e.g., Urticaria, Bronchospasm...',
      removeBulletAria: 'Remove reaction bullet',
      addBullet: 'Add Bullet',
      reactionNotePlaceholder: 'Additional reaction description or severity note...',
      addAllergy: 'Add Allergy',
      backBtn: 'Back',
      saveNextBtn: 'Save & Next',
    },
    step3: {
      progressText: 'Surgical · Step 3 of 3 · FH, SH & Review of Systems',
      progressAria: 'Surgical rotation progress: Step 3 of 3',
      fhTitle: 'Family History (FH)',
      mother: 'Mother',
      motherPlaceholder: 'Health status, chronic conditions, or age/cause of death...',
      father: 'Father',
      fatherPlaceholder: 'Health status, chronic conditions, or age/cause of death...',
      siblings: 'Siblings',
      siblingsPlaceholder: 'Number of siblings, relevant hereditary or surgical history...',
      notable: 'Notable',
      notablePlaceholder: 'Cancer, bleeding disorders, anesthesia reactions, diabetes...',
      shTitle: 'Social History (SH)',
      tobacco: 'Tobacco',
      tobaccoPlaceholder: 'Smoking, vaping, pack-years, or quit date...',
      alcohol: 'Alcohol',
      alcoholPlaceholder: 'Frequency, drinks/week, or none...',
      illicitDrugs: 'Illicit Drugs',
      illicitDrugsPlaceholder: 'Substance use history or none...',
      occupHome: 'Occup/Home',
      occupHomePlaceholder: 'Occupation, living situation, post-op support at home...',
      rosTitle: 'Review of Systems (ROS)',
      rosSubtitle: 'Check positive findings or describe below',
      positiveCountSuffix: 'positive',
      rosCategories: {
        General: 'General',
        HEENT: 'HEENT',
        Cardiovasc: 'Cardiovasc',
        Respiratory: 'Respiratory',
        Gastrointest: 'Gastrointest',
        Genitourinary: 'Genitourinary',
        Musculoskel: 'Musculoskel',
        Neurological: 'Neurological',
        Psychiatric: 'Psychiatric',
        'Skin/Heme': 'Skin/Heme',
      },
      rosSymptoms: {
        Fever: 'Fever',
        Chills: 'Chills',
        'Wt loss/gain': 'Wt loss/gain',
        Fatigue: 'Fatigue',
        Headache: 'Headache',
        'Vision Δ': 'Vision Δ',
        'Hearing Δ': 'Hearing Δ',
        'Sore throat': 'Sore throat',
        'Chest pain': 'Chest pain',
        Palpitations: 'Palpitations',
        Edema: 'Edema',
        Orthopnea: 'Orthopnea',
        Dyspnea: 'Dyspnea',
        Cough: 'Cough',
        Hemoptysis: 'Hemoptysis',
        Wheezing: 'Wheezing',
        'Nausea/Vom': 'Nausea/Vom',
        'Abd pain': 'Abd pain',
        'Diarrhea/Constip': 'Diarrhea/Constip',
        Dysuria: 'Dysuria',
        Frequency: 'Frequency',
        Urgency: 'Urgency',
        Hematuria: 'Hematuria',
        'Joint pain': 'Joint pain',
        Myalgia: 'Myalgia',
        'Back pain': 'Back pain',
        Numbness: 'Numbness',
        Weakness: 'Weakness',
        Dizziness: 'Dizziness',
        Syncope: 'Syncope',
        Anxiety: 'Anxiety',
        Depression: 'Depression',
        Insomnia: 'Insomnia',
        Rash: 'Rash',
        Pruritus: 'Pruritus',
        Bleeding: 'Bleeding',
        Bruising: 'Bruising',
      },
      rosNotesLabel: 'ROS Notes',
      rosNotesPlaceholder: 'Describe any positive ROS findings or pertinent negatives...',
      backBtn: 'Back',
      savingBtn: 'Saving Assessment...',
      completeBtn: 'Save & Complete Assessment ✓',
    },
    pdf: {
      topSubtitle: 'Surgical Rotation · Final Report',
      topTitle: 'A4 Printable Clinical Summary',
      allRotations: 'All Rotations',
      ready: 'Ready',
      downloadedPrefix: 'Downloaded',
      printFallbackMsg: 'PDF download unavailable — opening print dialog instead.',
      reportAriaLabel: 'Surgical Clinical History and Examination Report',
      reportBannerTitle:
        'University of Raparin — College of Nursing | Surgical Clinical History & Examination',
      identificationTitle: 'Clinical Header & Patient Identification',
      section1Title: '1. Chief Complaint (CC)',
      section2Title: '2. History of Present Illness (HPI)',
      section3Title: '3. Past Medical History (PMH)',
      section4Title: '4. Past Surgical History (PSH)',
      section5Title: '5. Medications (Dose, Route, Freq)',
      section6Title: '6. Allergies & Intolerances',
      section7Title: '7. Family History (FH)',
      section8Title: '8. Social History (SH)',
      section9Title: '9. Review of Systems (ROS)',
      pshHeaders: {
        procedure: 'Procedure',
        year: 'Year',
        notes: 'Notes',
      },
      medHeaders: {
        name: 'Name',
        dose: 'Dose',
        freq: 'Frequency',
        route: 'Route',
      },
      allergyHeaders: {
        allergenCategory: 'Allergen & Category',
        reactionNotes: 'Reaction Bullets & Notes',
      },
      rosNotesPrefix: 'ROS Notes:',
      attributionOrg:
        'Adult Clinic Digital Assessment System — Built for University of Raparin, College of Nursing',
      attributionDev: 'Developed by AB EMAAN • Software Engineering Student, College of Engineering',
      attributionFb: 'Facebook: Ab Emaan',
      attributionMotto: '“Built with faith, crafted with precision, in service of healing.”',
      editBtn: 'Edit',
      printBtn: 'Print',
      generatingBtn: 'Generating PDF...',
      downloadBtn: 'Download PDF',
    },
  },
  ku: {
    nav: {
      brand: 'زانکۆی ڕاپەڕین — کۆلێژی پەرستاری',
      home: 'سەرەکی',
      mainPortalHome: '← سەرەکی',
      surgicalRotation: 'بەشی نەشتەرگەری',
      medicalRotation: 'بەشی هەناوی',
      startSurgical: 'نەشتەرگەری',
      newPatient: 'نەخۆشی نوێ',
      navAriaLabel: 'بەشە کلینیکییەکان',
      toggleAriaLabel: 'گۆڕینی زمان',
    },
    home: {
      universityHeader: 'زانکۆی ڕاپەڕین — کۆلێژی پەرستاری',
      emblemAria: 'هێمای کۆلێژی پەرستاری — زانکۆی ڕاپەڕین',
      portalSubtitle: 'پۆرتاڵی هەڵسەنگاندنی کلینیکی · قۆناغی دووەم و سێیەم',
      title: 'پۆرتاڵی هەڵسەنگاندنی کلینیکی',
      subtitle: 'قۆناغ و بەشی کلینیکی خۆت هەڵبژێرە بۆ دەستپێکردن',
      stage2Section: 'قۆناغی دووەم · کلینیکی گەورەکان',
      stage2Badge: 'قۆناغی ٢',
      stage3Section: 'قۆناغی سێیەم · کلینیکی منداڵان و دایکایەتی',
      stage3Badge: 'قۆناغی ٣',
      surgicalTitle: 'بەشی نەشتەرگەری',
      surgicalDesc: 'مێژووی نەخۆشی نەشتەرگەری، PSH و پشکنینی کۆئەندامەکان لە ٣ هەنگاودا',
      surgicalMeta: '٣ هەنگاو · مێژووی کلینیکی و ڕاپۆرتی PDF',
      medicalTitle: 'بەشی هەناوی',
      medicalDesc: 'مێژووی هەناوی لە ٩ هەنگاودا، GCS، NEWS2 و پلانی چاودێری',
      medicalMeta: '٩ هەنگاو · کردنەوەی دەروازەی هەناوی',
      pediatricTitle: 'کلینیکی پەرستاری منداڵان',
      pediatricDesc:
        'مێژووی پەرستاری منداڵان لە ٧ هەنگاودا، کوتان، قۆناغەکانی گەشە و ڕاپۆرتی PDF',
      pediatricMeta: '٧ هەنگاو · کردنەوەی کلینیکی منداڵان',
      maternityTitle: 'کلینیکی دایکایەتی و نەوجێوانان',
      maternityDesc:
        'مێژووی دووگیانی لە 8 هەنگاودا، هەڵسەنگاندنی منداڵبوون و ڕاپۆرتی PDF',
      maternityMeta: '8 هەنگاو · کردنەوەی کلینیکی دایکایەتی',
      savedDraft: 'ڕەشنووسی پاشەکەوتکراو',
      clear: 'سڕینەوە',
      resume: 'بەردەوامبوون',
      footer: 'گەشەپێدراوە لەلایەن Ab Emaan · کۆلێژی ئەندازیاری',
      devContact: 'پەیوەندی بە گەشەپێدەر',
      devModalTitle: 'زانیاری گەشەپێدەر',
      devName: 'Ab Emaan',
      devRole: 'قوتابی ئەندازیاری نەرمامێر • کۆلێژی ئەندازیاری',
      devFbLabel: 'فەیسبووک — Ab Emaan',
      close: 'داخستن',
    },
    dialogs: {
      resetTitle: 'دەستپێکردن بۆ نەخۆشێکی نوێ؟',
      resetDescription:
        'ئەم کارە تەواوی زانیارییە پاشەکەوتکراوەکانی ئێستای نەخۆش لە هەنگاوەکانی ١–٣ دەسڕێتەوە.',
      cancel: 'پاشگەزبوونەوە',
      clearReset: 'سڕینەوە و دەستپێکردنەوە',
    },
    step1: {
      progressText: 'بەشی نەشتەرگەری · هەنگاوی ١ لە ٣ · مێژووی نەخۆش و HPI',
      progressAria: 'پێشکەوتنی بەشی نەشتەرگەری: هەنگاوی ١ لە ٣',
      newPatientBtn: '↻ نەخۆشی نوێ',
      cardTitle: 'زانیاری سەرەتایی و ناسنامەی نەخۆش',
      cardSubtitle: 'مێژووی کلینیکی نەشتەرگەری',
      student: 'قوتابی',
      studentPlaceholder: 'ناوی تەواوی قوتابی',
      bannedStudentError: 'ناوی قوتابی دروست نییە. تکایە ناوی تەواوی تۆمارکراوی خۆت بنووسە.',
      examiner: 'پشکنەر / سەرپەرشتیار',
      examinerPlaceholder: 'ناوی پزیشک یان سەرپەرشتیار',
      rotation: 'بەش / خول',
      rotationPlaceholder: 'نموونە: نەشتەرگەری گشتی',
      ward: 'قاوش',
      wardPlaceholder: 'نموونە: قاوشی A',
      patientName: 'ناوی نەخۆش',
      patientNamePlaceholder: 'ناوی تەواوی نەخۆش بنووسە',
      ageSex: 'تەمەن / ڕەگەز',
      agePlaceholder: 'تەمەن',
      ageAria: 'تەمەن',
      sexAria: 'ڕەگەز',
      sexOptions: {
        Male: 'نێر',
        Female: 'مێ',
      },
      dob: 'بەرواری لەدایکبوون',
      occupation: 'پیشە',
      occupationPlaceholder: 'نموونە: مامۆستا',
      place: 'شوێنی نیشتەجێبوون',
      placePlaceholder: 'نموونە: ڕانیە',
      mrn: 'ژمارەی تۆمار (MRN)',
      mrnPlaceholder: 'نموونە: SRG-204',
      patientId: 'ناسنامە (ID)',
      patientIdPlaceholder: 'نموونە: 1048',
      dateTime: 'بەروار / کات',
      dateAria: 'بەروار',
      timeAria: 'کات',
      bloodGroup: 'گرووپی خوێن',
      bloodGroupAria: 'گرووپی خوێن',
      sourceReliability: 'سەرچاوە / متمانەپێکراوی',
      sourceAria: 'سەرچاوەی زانیاری',
      sourceOptions: {
        'Primary (Patient)': 'سەرەکی (نەخۆش)',
        'Secondary (Other)': 'لاوەکی (کەسێکی تر)',
      },
      reliabilityPlaceholder: 'متمانەپێکراوی (نموونە: باش)',
      reliabilityAria: 'متمانەپێکراوی',
      secondarySourcePlaceholder: 'سەرچاوەی لاوەکی دیاری بکە (نموونە: ئەندامی خێزان، فایل)...',
      secondarySourceAria: 'وردەکاری سەرچاوەی لاوەکی',
      ccTitle: 'سکاڵای سەرەکی (CC)',
      ccPlaceholder: 'سکاڵای سەرەکی نەخۆش بنووسە...',
      hpiTitle: 'مێژووی نەخۆشی ئێستا (HPI)',
      hpiPlaceholder: 'دەستپێکردن، ماوە، پەرەسەندن و وردەکارییە پەیوەندیدارەکان بنووسە...',
      homeBtn: 'سەرەکی',
      saveNextBtn: 'پاشەکەوتکردن و داهاتوو',
    },
    step2: {
      progressText: 'بەشی نەشتەرگەری · هەنگاوی ٢ لە ٣ · مێژووی پزیشکی، نەشتەرگەری و دەرمان',
      progressAria: 'پێشکەوتنی بەشی نەشتەرگەری: هەنگاوی ٢ لە ٣',
      pmhTitle: 'مێژووی نەخۆشییەکانی پێشوو (PMH)',
      selectedCountSuffix: 'هەڵبژێردراو',
      pmhConditions: {
        Hypertension: 'پەستانی خوێن',
        Diabetes: 'شەکرە',
        'CAD / CHF': 'نەخۆشی دڵ',
        'Asthma/COPD': 'تەنگەنەفەسی',
        CKD: 'سستی گورچیلە',
        'Liver Dis.': 'نەخۆشی جگەر',
        'Stroke/TIA': 'جەڵتەی مێشک',
        Cancer: 'شێرپەنجە',
        'Thyroid Dis.': 'نەخۆشی ڕژێنی دەرەقی',
      },
      otherLabel: 'هی تر',
      otherPlaceholder: 'هەر نەخۆشییەکی تری پێشوو دیاری بکە...',
      pshTitle: 'مێژووی نەشتەرگەری پێشوو (PSH)',
      procedureNumber: 'نەشتەرگەری #',
      remove: 'لابردن',
      procedureLabel: 'نەشتەرگەری',
      procedurePlaceholder: 'نموونە: لابردنی ڕیخۆڵەکوێرە',
      yearLabel: 'ساڵ',
      yearPlaceholder: 'نموونە: 2021',
      notesLabel: 'تێبینی',
      notesPlaceholder: 'وردەکاری نەشتەرگەری، ئاڵۆزییەکان، نەخۆشخانە...',
      addProcedure: 'زیادکردنی نەشتەرگەری',
      medsTitle: 'دەرمانەکان',
      medicationNumber: 'دەرمان #',
      medNameLabel: 'ناوی دەرمان',
      medNamePlaceholder: 'نموونە: سێفتریاکسۆن، پاراسیتامۆڵ...',
      doseLabel: 'بڕ',
      dosePlaceholder: 'نموونە: 1 گم',
      freqLabel: 'ژمارەی جار',
      freqPlaceholder: 'نموونە: ڕۆژی ٢ جار',
      routeLabel: 'ڕێگەی وەرگرتن',
      routes: {
        Oral: 'دەمی',
        IV: 'خوێنبەر',
        IM: 'ماسولکە',
        SC: 'ژێرپێست',
        Topical: 'سەرپێست',
        Other: 'هی تر',
      },
      customRoutePlaceholder: 'ڕێگەی تر بنووسە (نموونە: هەڵمژین، کۆم)...',
      customRouteAria: 'ڕێگەی وەرگرتنی تر',
      addMedication: 'زیادکردنی دەرمان',
      allergiesTitle: 'هەستیاری و بەرگەنەگرتن',
      allergyNumber: 'هەستیاری #',
      allergenLabel: 'هۆکاری هەستیاری',
      allergenCategories: {
        Meds: 'دەرمان',
        Food: 'خواردن',
        Env: 'ژینگە',
        Other: 'هی تر',
      },
      allergenPlaceholder: 'ناوی ماددەی هەستیاری بنووسە (نموونە: پەنسلین، فستق)...',
      reactionLabel: 'کاردانەوە',
      reactionBulletPlaceholder: 'نموونە: پەڵەی پێست، تەنگەنەفەسی...',
      removeBulletAria: 'لابردنی خاڵی کاردانەوە',
      addBullet: 'زیادکردنی خاڵ',
      reactionNotePlaceholder: 'وردەکاری زیاتر لەسەر کاردانەوە یان توندی هەستیاری...',
      addAllergy: 'زیادکردنی هەستیاری',
      backBtn: 'گەڕانەوە',
      saveNextBtn: 'پاشەکەوتکردن و داهاتوو',
    },
    step3: {
      progressText: 'بەشی نەشتەرگەری · هەنگاوی ٣ لە ٣ · FH، SH و پشکنینی کۆئەندامەکان',
      progressAria: 'پێشکەوتنی بەشی نەشتەرگەری: هەنگاوی ٣ لە ٣',
      fhTitle: 'مێژووی خێزانی (FH)',
      mother: 'دایک',
      motherPlaceholder: 'باری تەندروستی، نەخۆشی درێژخایەن، یان تەمەن و هۆکاری کۆچ...',
      father: 'باوک',
      fatherPlaceholder: 'باری تەندروستی، نەخۆشی درێژخایەن، یان تەمەن و هۆکاری کۆچ...',
      siblings: 'خوشک و برا',
      siblingsPlaceholder: 'ژمارە، نەخۆشییە بۆماوەییەکان یان نەشتەرگەری پێشوو...',
      notable: 'تێبینی گرنگ',
      notablePlaceholder: 'شێرپەنجە، تێکچوونی خوێن مەیین، کاردانەوەی بێهۆشکاری، شەکرە...',
      shTitle: 'مێژووی کۆمەڵایەتی (SH)',
      tobacco: 'جگەرە و تووتن',
      tobaccoPlaceholder: 'جگەرەکێشان، ڤەیپ، ماوە و بڕ، یان کاتی وازهێنان...',
      alcohol: 'خواردنەوە کحولییەکان',
      alcoholPlaceholder: 'ڕێژە و ماوەی خواردنەوە، یان نەخواردنەوە...',
      illicitDrugs: 'ماددەی هۆشبەر',
      illicitDrugsPlaceholder: 'مێژووی بەکارهێنان یان نەبوونی...',
      occupHome: 'پیشە و باری خێزانی',
      occupHomePlaceholder: 'پیشە، بارودۆخی ماڵەوە و پشتگیری پاش نەشتەرگەری...',
      rosTitle: 'پشکنینی کۆئەندامەکان (ROS)',
      rosSubtitle: 'نیشانە ئەرێنییەکان دیاری بکە یان لە خوارەوە ڕوونیان بکەرەوە',
      positiveCountSuffix: 'ئەرێنی',
      rosCategories: {
        General: 'گشتی',
        HEENT: 'سەر و چاو و قوڕگ',
        Cardiovasc: 'دڵ و بۆری خوێن',
        Respiratory: 'کۆئەندامی هەناسە',
        Gastrointest: 'کۆئەندامی هەرس',
        Genitourinary: 'میزەڕۆ و زاوزێ',
        Musculoskel: 'ماسولکە و ئێسک',
        Neurological: 'دەمار',
        Psychiatric: 'دەروونی',
        'Skin/Heme': 'پێست و خوێن',
      },
      rosSymptoms: {
        Fever: 'تا',
        Chills: 'لەرز',
        'Wt loss/gain': 'گۆڕانی کێش',
        Fatigue: 'شەکەتی و بێهێزی',
        Headache: 'سەرئێشە',
        'Vision Δ': 'گۆڕانی بینین',
        'Hearing Δ': 'گۆڕانی بیستن',
        'Sore throat': 'قوڕگ ئێشە',
        'Chest pain': 'ئازاری سنگ',
        Palpitations: 'دڵەلەرزە',
        Edema: 'ئاوسانی جەستە',
        Orthopnea: 'هەناسەتەنگی پاڵکەوتن',
        Dyspnea: 'تەنگەنەفەسی',
        Cough: 'کۆکە',
        Hemoptysis: 'بەڵغەمی خوێناوی',
        Wheezing: 'خیزەی سنگ',
        'Nausea/Vom': 'دڵتێکەڵهاتن/ڕشانەوە',
        'Abd pain': 'ئازاری سک',
        'Diarrhea/Constip': 'سکچوون/قەبزی',
        Dysuria: 'سووتانەوەی میز',
        Frequency: 'زۆر میزکردن',
        Urgency: 'پەلەمیزکردن',
        Hematuria: 'خوێن لە میزدا',
        'Joint pain': 'ئازاری جومگەکان',
        Myalgia: 'ئازاری ماسولکە',
        'Back pain': 'ئازاری پشت',
        Numbness: 'سڕبوون',
        Weakness: 'بێهێزی',
        Dizziness: 'سەرگێژخواردن',
        Syncope: 'لەهۆشچوون',
        Anxiety: 'دڵەڕاوکێ',
        Depression: 'خەمۆکی',
        Insomnia: 'خەوزڕان',
        Rash: 'پەڵەی پێست',
        Pruritus: 'خورانی پێست',
        Bleeding: 'خوێنبەربوون',
        Bruising: 'شینووبوونەوە',
      },
      rosNotesLabel: 'تێبینییەکانی ROS',
      rosNotesPlaceholder: 'نیشانە ئەرێنییەکانی ROS یان تێبینییە گرنگەکان بنووسە...',
      backBtn: 'گەڕانەوە',
      savingBtn: 'پاشەکەوتکردنی هەڵسەنگاندن...',
      completeBtn: 'تەواوکردن و پاشەکەوتکردن ✓',
    },
    pdf: {
      topSubtitle: 'بەشی نەشتەرگەری · ڕاپۆرتی کۆتایی',
      topTitle: 'پوختەی کلینیکی A4 بۆ چاپکردن',
      allRotations: 'هەموو بەشەکان',
      ready: 'ئامادەیە',
      downloadedPrefix: 'داگیرا',
      printFallbackMsg: 'داگرتنی PDF بەردەست نییە — پەنجەرەی چاپکردن دەکرێتەوە.',
      reportAriaLabel: 'ڕاپۆرتی مێژووی کلینیکی و پشکنینی نەشتەرگەری',
      reportBannerTitle:
        'زانکۆی ڕاپەڕین — کۆلێژی پەرستاری | مێژووی کلینیکی و پشکنینی نەشتەرگەری',
      identificationTitle: 'زانیاری سەرەتایی و ناسنامەی نەخۆش',
      section1Title: '١. سکاڵای سەرەکی (CC)',
      section2Title: '٢. مێژووی نەخۆشی ئێستا (HPI)',
      section3Title: '٣. مێژووی نەخۆشییەکانی پێشوو (PMH)',
      section4Title: '٤. مێژووی نەشتەرگەری پێشوو (PSH)',
      section5Title: '٥. دەرمانەکان',
      section6Title: '٦. هەستیاری و بەرگەنەگرتن',
      section7Title: '٧. مێژووی خێزانی (FH)',
      section8Title: '٨. مێژووی کۆمەڵایەتی (SH)',
      section9Title: '٩. پشکنینی کۆئەندامەکان (ROS)',
      pshHeaders: {
        procedure: 'نەشتەرگەری',
        year: 'ساڵ',
        notes: 'تێبینی',
      },
      medHeaders: {
        name: 'ناوی دەرمان',
        dose: 'بڕ',
        freq: 'ژمارەی جار',
        route: 'ڕێگەی وەرگرتن',
      },
      allergyHeaders: {
        allergenCategory: 'هۆکاری هەستیاری و جۆر',
        reactionNotes: 'کاردانەوە و تێبینییەکان',
      },
      rosNotesPrefix: 'تێبینییەکانی ROS:',
      attributionOrg:
        'سیستەمی هەڵسەنگاندنی کلینیکی گەورەکان — دروستکراوە بۆ زانکۆی ڕاپەڕین، کۆلێژی پەرستاری',
      attributionDev: 'پەرەپێدراوە لەلایەن AB EMAAN • قوتابی ئەندازیاری نەرمامێر، کۆلێژی ئەندازیاری',
      attributionFb: 'فەیسبووک: Ab Emaan',
      attributionMotto: '“بە باوەڕ و وردەکارییەوە دروستکراوە بۆ خزمەتکردنی چاکبوونەوە.”',
      editBtn: 'دەستکاریکردن',
      printBtn: 'چاپکردن',
      generatingBtn: 'ئامادەکردنی PDF...',
      downloadBtn: 'داگرتنی PDF',
    },
  },
};
