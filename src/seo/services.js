import { doctorCount } from './doctors';

export const services = [
  {
    slug: 'diagnostic-centre-khulna', icon: 'microscope',
    title: { en: 'Diagnostic centre in Khulna', bn: 'খুলনায় ডায়াগনস্টিক সেন্টার' },
    meta: {
      en: 'Find pathology, X-ray, ultrasonography, ECG and other listed diagnostic tests at BICC in Sonadanga, Khulna. Call to confirm price and preparation.',
      bn: 'সোনাডাঙ্গা, খুলনায় BICC-এর প্যাথলজি, এক্স-রে, আলট্রাসনোগ্রাফি, ইসিজি ও অন্যান্য তালিকাভুক্ত পরীক্ষা দেখুন। মূল্য ও প্রস্তুতি ফোনে জানুন।'
    },
    answer: {
      en: 'BICC lists 156 diagnostic tests across pathology, X-ray, ultrasonography, ECG, microbiology and other categories. Search the full directory, then call before travelling to confirm the exact test, preparation, price and report time.',
      bn: 'BICC-এর তালিকায় প্যাথলজি, এক্স-রে, আলট্রাসনোগ্রাফি, ইসিজি, মাইক্রোবায়োলজি ও অন্যান্য বিভাগে ১৫৬টি পরীক্ষা আছে। পূর্ণ তালিকায় খুঁজে দেখে আসার আগে পরীক্ষা, প্রস্তুতি, মূল্য ও রিপোর্টের সময় ফোনে নিশ্চিত করুন।'
    },
    aliases: {
      en: ['diagnostic center', 'investigation centre', 'pathology lab', 'diagnostic lab in Sonadanga'],
      bn: ['ডায়াগনস্টিক সেন্টার', 'ইনভেস্টিগেশন সেন্টার', 'প্যাথলজি ল্যাব', 'সোনাডাঙ্গা ডায়াগনস্টিক']
    },
    available: {
      en: ['Searchable 156-test owner-provided directory', 'Pathology and microbiology categories', 'X-ray, ultrasonography and ECG categories', 'Call, WhatsApp and saved enquiry options'],
      bn: ['প্রতিষ্ঠান-প্রদত্ত ১৫৬টি পরীক্ষার খোঁজযোগ্য তালিকা', 'প্যাথলজি ও মাইক্রোবায়োলজি বিভাগ', 'এক্স-রে, আলট্রাসনোগ্রাফি ও ইসিজি বিভাগ', 'কল, হোয়াটসঅ্যাপ ও সংরক্ষিত অনুরোধের সুবিধা']
    },
    confirm: {
      en: ['Whether the exact test is available today', 'Prescription or preparation requirements', 'Current price and payment method', 'Sample time and expected report time'],
      bn: ['নির্দিষ্ট পরীক্ষাটি আজ পাওয়া যাবে কি না', 'প্রেসক্রিপশন বা প্রস্তুতির প্রয়োজন', 'বর্তমান মূল্য ও পেমেন্ট পদ্ধতি', 'নমুনা দেওয়ার সময় ও সম্ভাব্য রিপোর্টের সময়']
    }
  },
  {
    slug: 'pathology-lab-khulna', icon: 'flask',
    title: { en: 'Pathology and lab tests in Khulna', bn: 'খুলনায় প্যাথলজি ও ল্যাব টেস্ট' },
    meta: {
      en: 'Search BICC’s owner-provided pathology test directory in Sonadanga, Khulna. Confirm specimen preparation, price and report collection by phone.',
      bn: 'সোনাডাঙ্গা, খুলনায় BICC-এর প্রতিষ্ঠান-প্রদত্ত প্যাথলজি পরীক্ষার তালিকা খুঁজুন। নমুনার প্রস্তুতি, মূল্য ও রিপোর্ট সংগ্রহ ফোনে নিশ্চিত করুন।'
    },
    answer: {
      en: 'BICC’s directory includes routine and specialist pathology names, plus microbiology and other tests. Preparation can differ by test, so use the directory to identify the name and follow the instruction given by BICC or your clinician.',
      bn: 'BICC-এর তালিকায় সাধারণ ও বিশেষায়িত প্যাথলজি পরীক্ষার নামের পাশাপাশি মাইক্রোবায়োলজি ও অন্যান্য পরীক্ষা আছে। পরীক্ষাভেদে প্রস্তুতি বদলায়, তাই নামটি খুঁজে BICC বা চিকিৎসকের দেওয়া নির্দেশনা অনুসরণ করুন।'
    },
    aliases: {
      en: ['pathology', 'laboratory test', 'blood test', 'urine test', 'stool test'],
      bn: ['প্যাথলজি', 'ল্যাব টেস্ট', 'রক্ত পরীক্ষা', 'প্রস্রাব পরীক্ষা', 'পায়খানা পরীক্ষা']
    },
    available: {
      en: ['112 listed pathology tests', 'Eight microbiology and other listed tests', 'Search by the test name printed on a prescription', 'Direct phone confirmation before sampling'],
      bn: ['তালিকাভুক্ত ১১২টি প্যাথলজি পরীক্ষা', 'মাইক্রোবায়োলজি ও অন্যান্য তালিকাভুক্ত ৮টি পরীক্ষা', 'প্রেসক্রিপশনে লেখা পরীক্ষার নাম দিয়ে খোঁজ', 'নমুনা দেওয়ার আগে সরাসরি ফোনে নিশ্চিতকরণ']
    },
    confirm: {
      en: ['Fasting or timing instructions', 'Which specimen is required', 'Medicine-related instructions from your clinician', 'Report collection time and method'],
      bn: ['খালি পেট বা সময়সংক্রান্ত নির্দেশনা', 'কোন নমুনা প্রয়োজন', 'ওষুধসংক্রান্ত চিকিৎসকের নির্দেশনা', 'রিপোর্ট সংগ্রহের সময় ও পদ্ধতি']
    }
  },
  {
    slug: 'x-ray-khulna', icon: 'xray',
    title: { en: 'X-ray services in Khulna', bn: 'খুলনায় এক্স-রে সেবা' },
    meta: {
      en: 'Check BICC’s listed X-ray examinations in Sonadanga, Khulna. Call to confirm the exact view, prescription, availability, price and report time.',
      bn: 'সোনাডাঙ্গা, খুলনায় BICC-এর তালিকাভুক্ত এক্স-রে পরীক্ষা দেখুন। ভিউ, প্রেসক্রিপশন, প্রাপ্যতা, মূল্য ও রিপোর্টের সময় ফোনে নিশ্চিত করুন।'
    },
    answer: {
      en: 'BICC lists 21 X-ray examinations. Match the wording on the prescription with the directory and call before arriving. Tell the responsible staff and your clinician if pregnancy is possible before any X-ray examination.',
      bn: 'BICC-এর তালিকায় ২১টি এক্স-রে পরীক্ষা আছে। প্রেসক্রিপশনের নামের সঙ্গে তালিকা মিলিয়ে আসার আগে ফোন করুন। গর্ভধারণের সম্ভাবনা থাকলে এক্স-রের আগে দায়িত্বপ্রাপ্ত কর্মী ও চিকিৎসককে জানান।'
    },
    aliases: { en: ['X ray', 'Xray', 'radiography'], bn: ['এক্স-রে', 'এক্সরে', 'রেডিওগ্রাফি'] },
    available: {
      en: ['21 owner-listed X-ray examinations', 'Searchable examination names', 'Directions from Khulna Medical College Hospital', 'Appointment-request and call options'],
      bn: ['প্রতিষ্ঠান-তালিকাভুক্ত ২১টি এক্স-রে পরীক্ষা', 'পরীক্ষার নাম দিয়ে খোঁজার সুবিধা', 'খুলনা মেডিকেল কলেজ হাসপাতাল থেকে দিকনির্দেশ', 'অ্যাপয়েন্টমেন্ট অনুরোধ ও কলের সুবিধা']
    },
    confirm: {
      en: ['Exact body part and requested view', 'Whether a prescription is needed', 'Pregnancy and safety information', 'Current operating time, price and report time'],
      bn: ['শরীরের অংশ ও প্রয়োজনীয় ভিউ', 'প্রেসক্রিপশন প্রয়োজন কি না', 'গর্ভধারণ ও নিরাপত্তাসংক্রান্ত তথ্য', 'বর্তমান সেবার সময়, মূল্য ও রিপোর্টের সময়']
    },
    source: { label: 'RadiologyInfo — X-ray', url: 'https://www.radiologyinfo.org/en/x-ray' }
  },
  {
    slug: 'ultrasound-khulna', icon: 'scan',
    title: { en: 'Ultrasonography and ultrasound in Khulna', bn: 'খুলনায় আলট্রাসনোগ্রাফি ও আল্ট্রাসাউন্ড' },
    meta: {
      en: 'Find BICC’s listed ultrasonography examinations in Sonadanga, Khulna. Confirm the scan, preparation, appointment, price and reporting schedule.',
      bn: 'সোনাডাঙ্গা, খুলনায় BICC-এর তালিকাভুক্ত আলট্রাসনোগ্রাফি পরীক্ষা দেখুন। স্ক্যান, প্রস্তুতি, অ্যাপয়েন্টমেন্ট, মূল্য ও রিপোর্টের সময় জানুন।'
    },
    answer: {
      en: 'BICC lists 12 ultrasonography examinations. Instructions can differ by scan, so do not rely on a generic preparation rule: confirm the exact examination and follow the written instruction from BICC or your clinician.',
      bn: 'BICC-এর তালিকায় ১২টি আলট্রাসনোগ্রাফি পরীক্ষা আছে। স্ক্যানভেদে নির্দেশনা বদলাতে পারে, তাই সাধারণ কোনো নিয়ম ধরে নেবেন না—নির্দিষ্ট পরীক্ষা নিশ্চিত করে BICC বা চিকিৎসকের লিখিত নির্দেশনা অনুসরণ করুন।'
    },
    aliases: { en: ['ultrasound', 'ultrasonogram', 'ultrasonography', 'USG'], bn: ['আল্ট্রাসাউন্ড', 'আলট্রাসনোগ্রাম', 'আলট্রাসনোগ্রাফি', 'ইউএসজি'] },
    available: {
      en: ['12 owner-listed ultrasonography examinations', 'Search by scan name', 'Direct map and phone access', 'Specialist directory for related consultation'],
      bn: ['প্রতিষ্ঠান-তালিকাভুক্ত ১২টি আলট্রাসনোগ্রাফি পরীক্ষা', 'স্ক্যানের নাম দিয়ে খোঁজ', 'সরাসরি ম্যাপ ও ফোনের সুবিধা', 'সংশ্লিষ্ট পরামর্শের জন্য বিশেষজ্ঞ তালিকা']
    },
    confirm: {
      en: ['Exact scan name', 'Food, water or bladder instructions', 'Appointment time and who may accompany the patient', 'Current price and report time'],
      bn: ['নির্দিষ্ট স্ক্যানের নাম', 'খাবার, পানি বা ব্লাডারসংক্রান্ত নির্দেশনা', 'অ্যাপয়েন্টমেন্টের সময় ও সঙ্গে কে থাকতে পারবেন', 'বর্তমান মূল্য ও রিপোর্টের সময়']
    },
    source: { label: 'NHS — Ultrasound scan', url: 'https://www.nhs.uk/tests-and-treatments/ultrasound-scan/' }
  },
  {
    slug: 'ecg-test-khulna', icon: 'activity',
    title: { en: 'ECG test in Khulna', bn: 'খুলনায় ইসিজি পরীক্ষা' },
    meta: {
      en: 'Find the listed ECG examinations at BICC in Sonadanga, Khulna. Call to confirm prescription, appointment, price and report arrangements.',
      bn: 'সোনাডাঙ্গা, খুলনায় BICC-এর তালিকাভুক্ত ইসিজি পরীক্ষা দেখুন। প্রেসক্রিপশন, অ্যাপয়েন্টমেন্ট, মূল্য ও রিপোর্টের ব্যবস্থা ফোনে নিশ্চিত করুন।'
    },
    answer: {
      en: 'BICC lists ECG examinations in its diagnostic directory. Bring the prescription and relevant previous reports. Do not stop regular medicine unless the treating clinician specifically tells you to do so.',
      bn: 'BICC-এর ডায়াগনস্টিক তালিকায় ইসিজি পরীক্ষা আছে। প্রেসক্রিপশন ও প্রাসঙ্গিক আগের রিপোর্ট সঙ্গে আনুন। চিকিৎসক নির্দিষ্টভাবে না বললে নিয়মিত ওষুধ বন্ধ করবেন না।'
    },
    aliases: { en: ['ECG', 'EKG', 'electrocardiogram', 'heart test'], bn: ['ইসিজি', 'ইকেজি', 'হার্টের ইসিজি'] },
    available: {
      en: ['ECG category in the test directory', 'Call-to-confirm workflow', 'Medicine and heart-care specialist directory', 'Saved visit request with phone fallback'],
      bn: ['পরীক্ষার তালিকায় ইসিজি বিভাগ', 'ফোনে নিশ্চিত করার সহজ প্রক্রিয়া', 'মেডিসিন ও হৃদরোগ বিশেষজ্ঞ তালিকা', 'ফোন বিকল্পসহ সংরক্ষিত ভিজিট অনুরোধ']
    },
    confirm: {
      en: ['Whether a prescription or appointment is required', 'Current test hours', 'What previous reports to bring', 'Price and report collection'],
      bn: ['প্রেসক্রিপশন বা অ্যাপয়েন্টমেন্ট লাগবে কি না', 'বর্তমান পরীক্ষার সময়', 'কোন আগের রিপোর্ট আনতে হবে', 'মূল্য ও রিপোর্ট সংগ্রহ']
    },
    source: { label: 'MedlinePlus — Electrocardiogram', url: 'https://medlineplus.gov/lab-tests/electrocardiogram/' }
  },
  {
    slug: 'doctor-consultation-khulna', icon: 'doctor',
    title: { en: 'Specialist doctor consultation in Khulna', bn: 'খুলনায় বিশেষজ্ঞ ডাক্তার পরামর্শ' },
    meta: {
      en: `Search BICC’s owner-provided ${doctorCount.en}-doctor bilingual directory by specialty, degree or institution. Call to confirm today’s chamber schedule.`,
      bn: `বিশেষজ্ঞতা, ডিগ্রি বা প্রতিষ্ঠান দিয়ে BICC-এর প্রতিষ্ঠান-প্রদত্ত ${doctorCount.bn} জন ডাক্তারের দ্বিভাষিক তালিকা খুঁজুন। চেম্বারের সময় ফোনে নিশ্চিত করুন।`
    },
    answer: {
      en: `BICC publishes ${doctorCount.en} owner-provided doctor records across medicine, gynaecology, surgery, orthopaedics, kidney care, child health and other specialties. Chamber schedules can change; the website does not claim a slot until BICC confirms it.`,
      bn: `BICC-এর প্রতিষ্ঠান-প্রদত্ত তালিকায় মেডিসিন, গাইনি, সার্জারি, অর্থোপেডিকস, কিডনি, শিশু স্বাস্থ্যসহ বিভিন্ন বিভাগে ${doctorCount.bn} জন চিকিৎসক আছেন। চেম্বারের সময় বদলাতে পারে; BICC নিশ্চিত না করা পর্যন্ত ওয়েবসাইট কোনো সিরিয়াল নিশ্চিত বলে না।`
    },
    aliases: { en: ['doctor appointment', 'doctor serial', 'chamber schedule'], bn: ['ডাক্তার অ্যাপয়েন্টমেন্ট', 'ডাক্তার দেখানোর সিরিয়াল', 'চেম্বারের সময়'] },
    available: {
      en: [`${doctorCount.en} bilingual owner-provided doctor records`, 'Specialty and name search', 'Qualifications and institution details', 'Phone confirmation on every doctor card'],
      bn: [`প্রতিষ্ঠান-প্রদত্ত ${doctorCount.bn} জন ডাক্তারের দ্বিভাষিক তথ্য`, 'বিশেষজ্ঞতা ও নাম দিয়ে খোঁজ', 'ডিগ্রি ও প্রতিষ্ঠানের তথ্য', 'প্রতিটি ডাক্তার কার্ডে ফোনে নিশ্চিত করার ব্যবস্থা']
    },
    confirm: {
      en: ['Current chamber day and time', 'Consultation fee and payment method', 'Which previous records to bring', 'Whether the requested doctor is accepting patients'],
      bn: ['বর্তমান চেম্বারের দিন ও সময়', 'পরামর্শ ফি ও পেমেন্ট পদ্ধতি', 'কোন আগের কাগজপত্র আনতে হবে', 'নির্বাচিত ডাক্তার রোগী দেখছেন কি না']
    }
  },
  {
    slug: 'clinic-admission-khulna', icon: 'bed',
    title: { en: 'Clinic admission support in Khulna', bn: 'খুলনায় ক্লিনিক ভর্তি সহায়তা' },
    meta: {
      en: 'Speak with BICC about clinic admission, the responsible doctor, current bed or cabin availability and what to bring in Sonadanga, Khulna.',
      bn: 'সোনাডাঙ্গা, খুলনায় BICC-এর ক্লিনিক ভর্তি, দায়িত্বপ্রাপ্ত ডাক্তার, বর্তমান বেড বা কেবিন এবং প্রয়োজনীয় কাগজপত্র সম্পর্কে জানুন।'
    },
    answer: {
      en: 'Admission begins with a confirmed clinical plan and current availability. Call BICC with the patient’s doctor or department, prescription and contact number so the team can explain the appropriate next step.',
      bn: 'নিশ্চিত চিকিৎসা পরিকল্পনা ও বর্তমান প্রাপ্যতার ভিত্তিতে ভর্তি শুরু হয়। রোগীর ডাক্তার বা বিভাগ, প্রেসক্রিপশন ও যোগাযোগ নম্বর নিয়ে BICC-তে কল করুন—দলটি পরবর্তী সঠিক ধাপ জানাবে।'
    },
    aliases: { en: ['IPD', 'indoor patient', 'hospital admission', 'clinic admission'], bn: ['আইপিডি', 'ইনডোর', 'রোগী ভর্তি', 'ক্লিনিক ভর্তি'] },
    available: {
      en: ['Admission enquiry', 'Responsible department and doctor confirmation', 'Cabin availability enquiry', 'Admitted-patient pharmacy support'],
      bn: ['ভর্তি সম্পর্কে অনুসন্ধান', 'দায়িত্বপ্রাপ্ত বিভাগ ও ডাক্তার নিশ্চিতকরণ', 'কেবিন প্রাপ্যতা অনুসন্ধান', 'ভর্তি রোগীর ফার্মেসি সহায়তা']
    },
    confirm: {
      en: ['Doctor’s admission plan', 'Current bed or cabin availability', 'Required documents and deposit', 'Attendant and visiting arrangements'],
      bn: ['ডাক্তারের ভর্তি পরিকল্পনা', 'বর্তমান বেড বা কেবিন প্রাপ্যতা', 'প্রয়োজনীয় কাগজপত্র ও জমা', 'অ্যাটেনডেন্ট ও ভিজিটের নিয়ম']
    }
  },
  {
    slug: 'surgery-clinic-khulna', icon: 'surgery',
    title: { en: 'Surgery consultation and OT support in Khulna', bn: 'খুলনায় সার্জারি পরামর্শ ও OT সহায়তা' },
    meta: {
      en: 'Find BICC surgery specialists and ask about operation theatre support in Sonadanga, Khulna. Surgery requires a confirmed clinician plan.',
      bn: 'সোনাডাঙ্গা, খুলনায় BICC-এর সার্জারি বিশেষজ্ঞ ও অপারেশন থিয়েটার সহায়তা সম্পর্কে জানুন। সার্জারির জন্য চিকিৎসকের নিশ্চিত পরিকল্পনা প্রয়োজন।'
    },
    answer: {
      en: 'BICC lists general and laparoscopic surgery specialists and provides operation theatre support. A website request is not surgical clearance or a booking: consult the responsible surgeon and have BICC confirm the plan, team, date and availability.',
      bn: 'BICC-এর তালিকায় জেনারেল ও ল্যাপারোস্কোপিক সার্জারি বিশেষজ্ঞ আছেন এবং অপারেশন থিয়েটার সহায়তা দেওয়া হয়। ওয়েবসাইটের অনুরোধ সার্জারির ছাড়পত্র বা বুকিং নয়—দায়িত্বপ্রাপ্ত সার্জনের পরামর্শ নিয়ে পরিকল্পনা, দল, তারিখ ও প্রাপ্যতা BICC-এর সঙ্গে নিশ্চিত করুন।'
    },
    aliases: { en: ['surgery', 'operation', 'OT', 'laparoscopic surgery'], bn: ['সার্জারি', 'অপারেশন', 'অস্ত্রোপচার', 'ওটি', 'ল্যাপারোস্কোপিক সার্জারি'] },
    available: {
      en: ['General and laparoscopic surgeon directory', 'Operation theatre support enquiry', 'Admission and cabin enquiry', 'Call-first planning workflow'],
      bn: ['জেনারেল ও ল্যাপারোস্কোপিক সার্জনের তালিকা', 'অপারেশন থিয়েটার সহায়তা অনুসন্ধান', 'ভর্তি ও কেবিন অনুসন্ধান', 'আগে ফোন করে পরিকল্পনার প্রক্রিয়া']
    },
    confirm: {
      en: ['Surgeon and clinical plan', 'Procedure and anaesthesia arrangements', 'Required tests, documents and fasting instruction', 'Date, charges, cabin and team availability'],
      bn: ['সার্জন ও চিকিৎসা পরিকল্পনা', 'প্রক্রিয়া ও অ্যানেস্থেশিয়ার ব্যবস্থা', 'প্রয়োজনীয় পরীক্ষা, কাগজপত্র ও খালি পেটের নির্দেশনা', 'তারিখ, খরচ, কেবিন ও দলের প্রাপ্যতা']
    }
  },
  {
    slug: 'cabin-khulna', icon: 'cabin',
    title: { en: 'Clinic cabin enquiry in Khulna', bn: 'খুলনায় ক্লিনিক কেবিন অনুসন্ধান' },
    meta: {
      en: 'Ask BICC about current clinic cabin availability, facilities, charges and admission requirements in Sonadanga, Khulna.',
      bn: 'সোনাডাঙ্গা, খুলনায় BICC-এর বর্তমান ক্লিনিক কেবিন, সুবিধা, খরচ ও ভর্তির প্রয়োজনীয়তা সম্পর্কে জানুন।'
    },
    answer: {
      en: 'BICC provides cabin support for admitted patients, but the website does not publish a count, fixed rate or real-time vacancy. Call before travelling to confirm the suitable cabin, current charge and admission plan.',
      bn: 'BICC ভর্তি রোগীদের কেবিন সহায়তা দেয়, তবে ওয়েবসাইটে কেবিন সংখ্যা, নির্দিষ্ট মূল্য বা তাৎক্ষণিক খালি থাকার তথ্য প্রকাশ করা হয়নি। আসার আগে উপযুক্ত কেবিন, বর্তমান খরচ ও ভর্তি পরিকল্পনা ফোনে নিশ্চিত করুন।'
    },
    aliases: { en: ['clinic cabin', 'hospital room', 'patient cabin', 'admission room'], bn: ['ক্লিনিক কেবিন', 'হাসপাতাল রুম', 'রোগীর কেবিন', 'ভর্তির রুম'] },
    available: {
      en: ['Cabin enquiry for admitted patients', 'Admission coordination', 'Day-and-night pharmacy support for admitted patients', 'Map and direct call access'],
      bn: ['ভর্তি রোগীর কেবিন অনুসন্ধান', 'ভর্তি সমন্বয়', 'ভর্তি রোগীর জন্য দিন-রাত ফার্মেসি সহায়তা', 'ম্যাপ ও সরাসরি কল']
    },
    confirm: {
      en: ['Current vacancy and cabin type', 'Facilities included', 'Current daily charge and deposit', 'Attendant, visiting and discharge rules'],
      bn: ['বর্তমান খালি থাকা ও কেবিনের ধরন', 'অন্তর্ভুক্ত সুবিধা', 'বর্তমান দৈনিক খরচ ও জমা', 'অ্যাটেনডেন্ট, ভিজিট ও ছাড়পত্রের নিয়ম']
    }
  }
];

export const serviceBySlug = (slug) => services.find((service) => service.slug === slug);
