/* ==================================================================
   ASU Medical Centre - shared data
   Edit things HERE once and every page updates:
   - contact details and the ambulance number  (SITE)
   - the master list of departments            (DEPARTMENTS)
     -> feeds the Services page, Departments page, appointment form,
        job form, footer and the "Departments" figure on the About page,
        so services and departments always tally.
   - the staff list                            (STAFF)
================================================================== */

const SITE = {
  name: 'ASU Medical Centre',
  tagline: 'Your health... Our Priority',
  email: 'abdullahimoha750@gmail.com',
  phone: '+2347088992028',
  phoneDisplay: '+234 708 899 2028',

  // >>> CHANGE THIS to the real ambulance / emergency line <<<
  ambulancePhone: '+2347088992028',
  ambulanceDisplay: '+234 708 899 2028',
  // Nigeria's national emergency number
  nationalEmergency: '112',

  location: 'Zaria, Kaduna State, Nigeria',
  social: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    x: 'https://x.com'
  },
  // Figures shown on the About page ("Departments" is counted automatically)
  stats: { doctors: 50, researchLabs: 12, awards: 100 }
};

/* Each department = one service card on Services.html and one tab on Departments.html */
const DEPARTMENTS = [
  {
    id: 'emergency', name: 'Emergency Medicine', service: 'Emergency & Ambulance Care',
    icon: 'fa-truck-medical', accent: '#dc2626', photo: 'emergency.jpg',
    blurb: 'Round-the-clock emergency care and ambulance dispatch for accidents, severe illness and life-threatening conditions.',
    about: [
      'Our Emergency Medicine team is on call 24 hours a day, 7 days a week, to stabilise and treat patients with urgent and life-threatening conditions.',
      'Ambulance crews are dispatched from our emergency line and begin care before the patient even reaches the hospital.'
    ],
    offers: ['24/7 trauma and resuscitation', 'Ambulance dispatch and transfer', 'Triage and rapid assessment']
  },
  {
    id: 'internal-medicine', name: 'Internal Medicine', service: 'Medical Checkups',
    icon: 'fa-stethoscope', accent: '#0077b5', photo: 'internal-medicine.jpg',
    blurb: 'Routine and full-body checkups, plus diagnosis and long-term care for adult conditions such as diabetes and hypertension.',
    about: [
      'Our physicians look after adults with acute and chronic conditions, from routine health screening to complex, multi-system illness.',
      'Checkup packages with blood tests and vital-sign monitoring help catch problems early and keep your health on track.'
    ],
    offers: ['Medical checkups and health screening', 'Diabetes and hypertension clinics', 'Kidney, lung and joint (rheumatology) care']
  },
  {
    id: 'surgery', name: 'General Surgery', service: 'Surgical Care',
    icon: 'fa-scissors', accent: '#0f766e', photo: 'surgery.jpg',
    blurb: 'Surgical consultations, minor and major operations, and recovery care, from day-case procedures to emergency surgery.',
    about: [
      'Our surgeons perform a wide range of elective and emergency procedures in modern, well-equipped operating theatres.',
      'Every patient is guided from the first consultation through anaesthesia, surgery and recovery, with clear communication at each step.'
    ],
    offers: ['Day-case and major surgery', 'Abdominal and urological surgery', 'Pre-operative assessment and recovery care']
  },
  {
    id: 'orthopedics', name: 'Orthopedics', service: 'Orthopedic Care',
    icon: 'fa-bone', accent: '#f59e0b', photo: 'orthopedics.jpg',
    blurb: 'Bone, joint and muscle care: fractures, arthritis, sports injuries and rehabilitation.',
    about: [
      'The Orthopedics department specializes in the diagnosis and treatment of musculoskeletal disorders, including bones, joints, ligaments, and muscles. We offer surgical and non-surgical solutions for fractures, arthritis, and sports injuries.',
      'Our team uses minimally invasive techniques and personalized rehabilitation plans for faster recovery.'
    ],
    offers: ['Joint replacement surgery', 'Sports injury management', 'Fracture care']
  },
  {
    id: 'obstetrics-gynecology', name: 'Obstetrics & Gynecology', service: "Maternity & Women's Health",
    icon: 'fa-person-pregnant', accent: '#db2777',
    blurb: "Prenatal care, safe delivery, postnatal support and women's health consultations.",
    about: [
      'Our maternity team supports mothers through pregnancy, labour, delivery and the weeks after birth, with antenatal clinics and a dedicated labour ward.',
      "Gynecology services cover routine women's health, family planning and the diagnosis and treatment of gynecological conditions."
    ],
    offers: ['Antenatal and postnatal care', 'Safe delivery and caesarean section', 'Family planning and gynecological clinics']
  },
  {
    id: 'pediatrics', name: 'Pediatrics', service: 'Child Health',
    icon: 'fa-baby', accent: '#d97706', photo: 'pediatrics.jpg',
    blurb: 'Compassionate healthcare for infants, children and adolescents, from vaccinations to childhood illnesses.',
    about: [
      'Our pediatric team provides compassionate, comprehensive healthcare for infants, children, and adolescents. We cover everything from routine wellness checks and vaccinations to specialized care for childhood illnesses.',
      'We strive to create a warm and friendly environment to make every visit comfortable for our young patients.'
    ],
    offers: ['Routine wellness checks and vaccinations', 'Newborn and infant care', 'Treatment of childhood illnesses']
  },
  {
    id: 'cardiology', name: 'Cardiology', service: 'Heart Care',
    icon: 'fa-heart-pulse', accent: '#2563eb',
    blurb: 'Diagnosis and treatment of heart and blood-vessel conditions, from routine heart checks to complex interventions.',
    about: [
      'Cardiology is a branch of medicine that deals with disorders of the heart and the cardiovascular system. Our world-class cardiologists specialize in the diagnosis and treatment of congenital heart defects, coronary artery disease, heart failure, and electrophysiology.',
      'We use the latest diagnostic imaging and minimally invasive surgical techniques to ensure the best possible outcomes for our patients. Your heart health is our priority, offering routine check-ups and complex interventions.'
    ],
    offers: ['ECG and stress testing', 'Angiography and stenting', 'Pacemaker implantation']
  },
  {
    id: 'neurology', name: 'Neurology', service: 'Brain & Nerve Care',
    icon: 'fa-brain', accent: '#065f46',
    blurb: 'Care for disorders of the brain, spinal cord and nerves, including stroke, epilepsy and migraine.',
    about: [
      "Our Neurology department treats disorders of the nervous system, including the brain, spinal cord, and nerves. We provide advanced care for strokes, epilepsy, multiple sclerosis, and Alzheimer's disease.",
      'Utilizing state-of-the-art MRI and specialized neuro-diagnostics, our team is dedicated to improving quality of life for patients with complex neurological conditions.'
    ],
    offers: ['Stroke recovery programs', 'Epilepsy monitoring unit', 'Migraine treatment plans']
  },
  {
    id: 'gastroenterology-hepatology', name: 'Gastroenterology & Hepatology', service: 'Liver & Digestive Care',
    icon: 'fa-disease', accent: '#b91c1c',
    blurb: 'Specialist care for the liver, gallbladder, pancreas and digestive system.',
    about: [
      'Focused on the liver, gallbladder, biliary tree, and pancreas, our Hepatology specialists address a wide range of digestive diseases, including hepatitis, cirrhosis, and fatty liver disease.',
      'We offer advanced endoscopic procedures and personalized care plans to manage and treat chronic liver conditions effectively.'
    ],
    offers: ['Hepatitis screening and treatment', 'Endoscopy services', 'Fatty liver and cirrhosis management']
  },
  {
    id: 'oncology', name: 'Oncology', service: 'Cancer Care',
    icon: 'fa-ribbon', accent: '#ef4444',
    blurb: 'Cancer screening, diagnosis, chemotherapy and supportive care for patients and their families.',
    about: [
      'Our Oncology department provides comprehensive cancer care, including diagnosis, chemotherapy, radiation therapy, and supportive services. We focus on personalized treatment plans and compassionate support for patients and families.',
      'Our multidisciplinary team collaborates to deliver the latest therapies and improve patient outcomes.'
    ],
    offers: ['Cancer screening and diagnosis', 'Chemotherapy and radiation', 'Supportive care services']
  },
  {
    id: 'ophthalmology', name: 'Ophthalmology', service: 'Eye Care',
    icon: 'fa-eye', accent: '#10b981',
    blurb: 'Eye exams, glaucoma and cataract care, corrective lenses and eye surgery.',
    about: [
      'Dedicated to preserving and restoring sight, our Eye Care center offers routine eye exams, advanced testing for glaucoma and cataracts, and surgical services.',
      'Whether you need new corrective lenses or complex ocular surgery, our ophthalmologists provide expert care for optimal eye health.'
    ],
    offers: ['Routine eye exams and vision tests', 'Glaucoma and cataract screening', 'Cataract and ocular surgery']
  },
  {
    id: 'ent', name: 'Ear, Nose & Throat (ENT)', service: 'Ear, Nose & Throat Care',
    icon: 'fa-ear-listen', accent: '#7c3aed',
    blurb: 'Diagnosis and treatment of hearing, sinus, throat and voice problems in adults and children.',
    about: [
      'Our ENT specialists treat conditions of the ear, nose, throat, head and neck, from recurring infections and sinus problems to hearing loss.',
      'We offer clinic-based assessments, hearing tests and surgical care where it is needed.'
    ],
    offers: ['Hearing tests and ear care', 'Sinus, tonsil and throat treatment', 'Head and neck surgery']
  },
  {
    id: 'dental', name: 'Dental', service: 'Dental Care',
    icon: 'fa-tooth', accent: '#0ea5e9',
    blurb: 'Check-ups, cleaning, fillings, extractions and oral health advice for the whole family.',
    about: [
      'Our dental clinic provides preventive, restorative and emergency dental care in a calm, hygienic setting.',
      'From a routine check-up to a painful tooth, our dentists focus on keeping your smile healthy and comfortable.'
    ],
    offers: ['Check-ups, scaling and polishing', 'Fillings and extractions', 'Oral health education']
  },
  {
    id: 'dermatology', name: 'Dermatology', service: 'Skin Care',
    icon: 'fa-hand-dots', accent: '#ea580c',
    blurb: 'Treatment of skin, hair and nail conditions, including rashes, acne, eczema and infections.',
    about: [
      'Our dermatologists diagnose and treat a wide range of skin, hair and nail conditions in patients of all ages.',
      'Care plans are tailored to each patient, with clear advice on treatment and prevention.'
    ],
    offers: ['Rash, acne and eczema treatment', 'Skin infection care', 'Minor skin procedures']
  },
  {
    id: 'psychiatry', name: 'Psychiatry', service: 'Mental Health Care',
    icon: 'fa-comments', accent: '#4f46e5',
    blurb: 'Confidential assessment, counselling and treatment for mental health and emotional wellbeing.',
    about: [
      'Our psychiatry team offers confidential, respectful care for conditions such as depression, anxiety and stress-related illness.',
      'Treatment may include counselling, medication and support for families.'
    ],
    offers: ['Confidential assessment and counselling', 'Depression and anxiety care', 'Family support']
  },
  {
    id: 'radiology', name: 'Radiology', service: 'Imaging & Scans',
    icon: 'fa-x-ray', accent: '#6366f1',
    blurb: 'X-rays, ultrasound, CT and MRI scans, reported by expert radiologists.',
    about: [
      'Our Radiology department provides advanced imaging services including X-rays, CT scans, MRI, and ultrasound. Our expert radiologists ensure accurate diagnosis and support all clinical specialties.',
      'We use cutting-edge technology for early detection and monitoring of diseases, prioritizing patient safety and comfort.'
    ],
    offers: ['Digital X-ray imaging', 'CT and MRI scans', 'Ultrasound diagnostics']
  },
  {
    id: 'medical-laboratory', name: 'Medical Laboratory', service: 'Laboratory & Blood Tests',
    icon: 'fa-vial', accent: '#0891b2', photo: 'laboratory.jpg',
    blurb: 'Blood tests, urine and stool tests, microbiology and pathology, with fast, accurate results.',
    about: [
      'Our accredited laboratory runs comprehensive blood tests and all kinds of medical checkup investigations so your health is thoroughly monitored.',
      'Strict hygiene and quality-control standards ensure reliable results that doctors can act on quickly.'
    ],
    offers: ['Haematology and blood grouping', 'Microbiology and chemical pathology', 'Histopathology and serology']
  },
  {
    id: 'pharmacy', name: 'Pharmacy', service: 'Pharmacy',
    icon: 'fa-pills', accent: '#16a34a', cta: { label: 'Ask the pharmacy', href: 'Contact.html?subject=Pharmacy%20order' },
    blurb: 'Genuine medicines dispensed on prescription. Send your contact and prescription details and our staff will confirm your order.',
    about: [
      'Our pharmacy dispenses quality-assured medicines and gives clear guidance on how to take them safely.',
      'To order drugs, send your contact details, prescription details and evidence of the prescription, and our staff will confirm your order.'
    ],
    offers: ['Prescription dispensing', 'Medication counselling', 'Order confirmation by phone or email']
  },
  {
    id: 'nursing', name: 'Nursing Services', service: 'Nursing & Midwifery Care',
    icon: 'fa-user-nurse', accent: '#0d9488', photo: 'nursing.jpg',
    blurb: 'Skilled ward, theatre, clinic and midwifery nursing care around the clock.',
    about: [
      'Our nurses and midwives are the backbone of patient care, working in wards, clinics, theatres and the emergency unit.',
      'From wound care and medication to comfort and patient education, they make sure every patient is treated with dignity.'
    ],
    offers: ['Ward and clinic nursing', 'Midwifery and newborn care', 'Wound care and patient education']
  }
];

/* Non-clinical teams (used only in the job application form) */
const SUPPORT_UNITS = ['Administration', 'Information Technology', 'Public Health', 'Other'];

/* Staff groups shown on Staff.html */
const STAFF_GROUPS = ['Doctor', 'Nurse', 'Lab Scientist', 'Professor'];

/* department = must match a DEPARTMENTS name. photo is optional (initials are shown without one). */
const STAFF = [
  // ---- Doctors ----
  { name: 'Dr. Aisha Bello',     group: 'Doctor', rank: 'Head of Department', department: 'Emergency Medicine' },
  { name: 'Dr. John Okafor',     group: 'Doctor', rank: 'Consultant',         department: 'Cardiology' },
  { name: 'Dr. Fatima Yusuf',    group: 'Doctor', rank: 'Specialist',         department: 'Obstetrics & Gynecology' },
  { name: 'Dr. Samuel Eze',      group: 'Doctor', rank: 'Head of Department', department: 'General Surgery' },
  { name: 'Dr. Grace Adeniyi',   group: 'Doctor', rank: 'Consultant',         department: 'Pediatrics' },
  { name: 'Dr. Ahmed Musa',      group: 'Doctor', rank: 'Specialist',         department: 'Emergency Medicine' },
  { name: 'Dr. Chinedu Obi',     group: 'Doctor', rank: 'Consultant',         department: 'Cardiology' },
  { name: 'Dr. Maryam Sani',     group: 'Doctor', rank: 'Specialist',         department: 'Obstetrics & Gynecology' },
  { name: 'Dr. Peter Udo',       group: 'Doctor', rank: 'Head of Department', department: 'General Surgery' },
  { name: 'Dr. Blessing Okon',   group: 'Doctor', rank: 'Consultant',         department: 'Pediatrics' },
  { name: 'Dr. Ibrahim Lawal',   group: 'Doctor', rank: 'Specialist',         department: 'Emergency Medicine' },
  { name: 'Dr. Ngozi Nwosu',     group: 'Doctor', rank: 'Consultant',         department: 'Cardiology' },
  { name: 'Dr. Halima Abdullahi',group: 'Doctor', rank: 'Specialist',         department: 'Obstetrics & Gynecology' },
  { name: 'Dr. David Olatunji',  group: 'Doctor', rank: 'Head of Department', department: 'General Surgery' },
  { name: 'Dr. Esther Ibe',      group: 'Doctor', rank: 'Consultant',         department: 'Pediatrics' },

  // ---- Nurses ----
  { name: 'Hauwa Garba',     group: 'Nurse', rank: 'Chief Nursing Officer',     department: 'Nursing Services' },
  { name: 'Yakubu Danjuma',  group: 'Nurse', rank: 'Senior Nursing Officer',    department: 'Emergency Medicine', photo: 'nurse-male.jpg' },
  { name: 'Rakiya Aliyu',    group: 'Nurse', rank: 'Nursing Officer I',         department: 'Pediatrics' },
  { name: 'Chiamaka Nnadi',  group: 'Nurse', rank: 'Principal Midwife',         department: 'Obstetrics & Gynecology' },
  { name: 'Ifeanyi Okeke',   group: 'Nurse', rank: 'Senior Nursing Officer',    department: 'General Surgery' },

  // ---- Lab scientists ----
  { name: 'Abubakar Suleiman', group: 'Lab Scientist', rank: 'Chief Medical Laboratory Scientist',     department: 'Medical Laboratory', focus: 'Haematology', photo: 'lab-male.jpg' },
  { name: 'Funke Adebayo',     group: 'Lab Scientist', rank: 'Principal Medical Laboratory Scientist', department: 'Medical Laboratory', focus: 'Microbiology' },
  { name: 'Emeka Onuoha',      group: 'Lab Scientist', rank: 'Senior Medical Laboratory Scientist',    department: 'Medical Laboratory', focus: 'Chemical Pathology' },
  { name: 'Amina Kabir',       group: 'Lab Scientist', rank: 'Senior Medical Laboratory Scientist',    department: 'Medical Laboratory', focus: 'Histopathology' },
  { name: 'Tunde Bakare',      group: 'Lab Scientist', rank: 'Medical Laboratory Scientist',           department: 'Medical Laboratory', focus: 'Immunology & Serology' },

  // ---- Professors ----
  { name: 'Prof. Garba Ibrahim',    group: 'Professor', rank: 'Professor of Cardiology',               department: 'Cardiology' },
  { name: 'Prof. Ngozi Okonkwo',    group: 'Professor', rank: 'Professor of Pediatrics',               department: 'Pediatrics' },
  { name: 'Prof. Salihu Danladi',   group: 'Professor', rank: 'Professor of Surgery',                  department: 'General Surgery' },
  { name: 'Prof. Folake Adeyemi',   group: 'Professor', rank: 'Professor of Obstetrics & Gynecology',  department: 'Obstetrics & Gynecology' },
  { name: 'Prof. Umar Faruk Sani',  group: 'Professor', rank: 'Professor of Neurology',                department: 'Neurology' }
];
