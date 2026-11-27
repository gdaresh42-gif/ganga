import {
  ApplicationRecord,
  DocumentTemplate,
  EligibilityAnswers,
  Scheme,
} from '../types/scheme';

export function generateSampleDocDataUrl(
  title: string,
  subtitle: string,
  accentHex = '#0B2545',
  isBlurry = false
): string {
  const filterAttr = isBlurry ? 'filter="url(#blurFilter)"' : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">
    <defs>
      <filter id="blurFilter"><feGaussianBlur stdDeviation="2.6" /></filter>
    </defs>
    <rect width="320" height="200" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <g ${filterAttr}>
      <rect x="0" y="0" width="320" height="44" rx="14" fill="${accentHex}"/>
      <rect x="0" y="28" width="320" height="16" fill="${accentHex}"/>
      <text x="18" y="28" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="700">${title.replace(/[<>&]/g, '')}</text>
      <rect x="18" y="62" width="66" height="80" rx="8" fill="#E2E8F0" stroke="#94A3B8"/>
      <circle cx="51" cy="92" r="14" fill="#94A3B8"/>
      <path d="M29 130c4-14 40-14 44 0" fill="#94A3B8"/>
      <rect x="102" y="66" width="188" height="14" rx="4" fill="#1E293B"/>
      <rect x="102" y="90" width="140" height="11" rx="4" fill="#64748B"/>
      <rect x="102" y="110" width="164" height="11" rx="4" fill="#64748B"/>
      <text x="102" y="144" fill="#0F172A" font-family="monospace" font-size="13" font-weight="600">${subtitle.replace(/[<>&]/g, '')}</text>
      <text x="18" y="178" fill="#475569" font-family="sans-serif" font-size="11">SYNTHETIC DEMO COPY · VERIFIED FORMAT</text>
    </g>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const DOCUMENT_TEMPLATES: Record<string, DocumentTemplate> = {
  aadhaar: {
    id: 'aadhaar',
    sampleCode: 'XXXX-XXXX-4821',
    required: true,
    name: {
      hi: 'आधार कार्ड (पहचान पत्र)',
      ta: 'ஆதார் அட்டை (அடையாளச் சான்று)',
      bn: 'আধার কার্ড (পরিচয়পত্র)',
      mr: 'आधार कार्ड (ओळखपत्र)',
      en: 'Aadhaar Card (Identity Proof)',
    },
    hint: {
      hi: 'आगे और पीछे दोनों तरफ़ से नाम साफ़ दिखना चाहिए',
      ta: 'பெயர் மற்றும் எண் தெளிவாகத் தெரியும் படம்',
      bn: 'নাম ও নম্বর স্পষ্টভাবে দেখা যাওয়া ছবি',
      mr: 'नाव आणि क्रमांक स्पष्ट दिसणारा फोटो',
      en: 'Front side showing your full name and 12-digit number',
    },
  },
  bank_passbook: {
    id: 'bank_passbook',
    sampleCode: 'AC •••• 9140',
    required: true,
    name: {
      hi: 'बैंक पासबुक का पहला पन्ना',
      ta: 'வங்கி பாஸ்புக் முதல் பக்கம்',
      bn: 'ব্যাংক পাসবুকের প্রথম পাতা',
      mr: 'बँक पासबुकचे पहिले पान',
      en: 'Bank Passbook First Page',
    },
    hint: {
      hi: 'खाता संख्या और IFSC कोड साफ़ दिखना चाहिए',
      ta: 'கணக்கு எண் மற்றும் IFSC குறியீடு தெளிவாக இருக்க வேண்டும்',
      bn: 'অ্যাকাউন্ট নম্বর ও IFSC কোড স্পষ্ট থাকা চাই',
      mr: 'खाते क्रमांक आणि IFSC कोड स्पष्ट दिसावा',
      en: 'Account number & IFSC code for direct bank transfer',
    },
  },
  income_cert: {
    id: 'income_cert',
    sampleCode: 'INC-2026-109',
    required: true,
    name: {
      hi: 'आय या राशन कार्ड प्रमाणपत्र',
      ta: 'வருமானச் சான்று அல்லது குடும்ப அட்டை',
      bn: 'আয়ের শংসাপত্র বা রেশন কার্ড',
      mr: 'उत्पन्नाचा दाखला किंवा रेशन कार्ड',
      en: 'Income Certificate or Ration Card',
    },
    hint: {
      hi: 'तहसील या ग्राम पंचायत द्वारा जारी प्रमाण',
      ta: 'வருவாய்த் துறை வழங்கிய சான்றிதழ்',
      bn: 'সরকারি দপ্তরের দেওয়া শংসাপত্র',
      mr: 'तहसीलदार किंवा ग्रामपंचायतीचा दाखला',
      en: 'Issued by local revenue office or valid ration card',
    },
  },
  land_record: {
    id: 'land_record',
    sampleCode: 'KHATA-74/B',
    required: true,
    name: {
      hi: 'खेती की ज़मीन का कागज़ (खतौनी)',
      ta: 'நில உரிமைப் பட்டா / சிட்டா',
      bn: 'জমির পরচা / খতিয়ান',
      mr: 'शेतीचा ७/१२ उतारा',
      en: 'Agricultural Land Record (7/12 / Patta)',
    },
    hint: {
      hi: 'किसान के नाम पर ज़मीन का विवरण',
      ta: 'விவசாயி பெயரில் உள்ள நில ஆவணம்',
      bn: 'কৃষকের নামে জমির মালিকানা তথ্য',
      mr: 'शेतकऱ्याच्या नावावरील जमिनीचा उतारा',
      en: 'Shows cultivable land ownership in applicant name',
    },
  },
  age_proof: {
    id: 'age_proof',
    sampleCode: 'DOB-1961-04',
    required: true,
    name: {
      hi: 'आयु प्रमाण (मतदाता कार्ड / जन्म प्रमाण)',
      ta: 'வயது சான்று (வாக்காளர் அட்டை)',
      bn: 'বয়সের প্রমাণ (ভোটার কার্ড)',
      mr: 'वयाचा पुरावा (मतदार कार्ड)',
      en: 'Age Proof (Voter ID / Birth Record)',
    },
    hint: {
      hi: '60+ आयु की पुष्टि के लिए जन्म वर्ष साफ़ हो',
      ta: '60+ வயதை உறுதிப்படுத்தும் ஆவணம்',
      bn: '৬০+ বয়স প্রমাণের জন্য জন্ম সাল স্পষ্ট থাকা চাই',
      mr: '६०+ वयाची खात्री करण्यासाठी जन्म वर्ष स्पष्ट असावे',
      en: 'Confirms age 60+ for pension disbursement',
    },
  },
};

export const SCHEMES: Scheme[] = [
  {
    id: 'old_age_pension',
    category: 'pension',
    requiredDocs: ['aadhaar', 'age_proof', 'bank_passbook'],
    name: {
      hi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन',
      ta: 'இந்திரா காந்தி முதியோர் ஓய்வூதியத் திட்டம்',
      bn: 'ইন্দিরা গান্ধী বার্ধক্য ভাতা প্রকল্প',
      mr: 'इंदिरा गांधी राष्ट्रीय वृद्धापकाळ पेन्शन',
      en: 'Indira Gandhi National Old Age Pension',
    },
    department: {
      hi: 'ग्रामीण एवं सामाजिक कल्याण विभाग',
      ta: 'சமூக நலத்துறை',
      bn: 'সমাজকল্যাণ দপ্তর',
      mr: 'सामाजिक न्याय विभाग',
      en: 'Dept. of Social Welfare & Pensions',
    },
    benefitAmount: {
      hi: '₹1,000 – ₹1,500 / माह',
      ta: '₹1,000 – ₹1,500 / மாதம்',
      bn: '₹১,০০০ – ₹১,৫০০ / মাস',
      mr: '₹१,००० – ₹१,५०० / महिना',
      en: '₹1,000 – ₹1,500 / month',
    },
    shortDescription: {
      hi: '60 वर्ष से अधिक आयु के वरिष्ठ नागरिकों के सीधे बैंक खाते में मासिक पेंशन सहायता।',
      ta: '60 வயதுக்கு மேற்பட்ட மூத்த குடிமக்களுக்கு வங்கிக் கணக்கில் மாத ஓய்வூதியம்.',
      bn: '৬০ বছরের বেশি বয়সী প্রবীণ নাগরিকদের ব্যাংক অ্যাকাউন্টে সরাসরি মাসিক পেনশন।',
      mr: '६० वर्षांवरील ज्येष्ठ नागरिकांना थेट बँक खात्यात मासिक पेन्शन मदत.',
      en: 'Monthly pension paid directly into the bank account of senior citizens aged 60+.',
    },
    whyEligibleDefault: {
      hi: '60+ आयु वर्ग और आय सीमा के अनुसार पात्र',
      ta: '60+ வயது மற்றும் வருமான வரம்பிற்குப் பொருந்துகிறது',
      bn: '৬০+ বয়স ও আয়ের সীমার সাথে মানানসই',
      mr: '६०+ वय आणि उत्पन्न मर्यादेनुसार पात्र',
      en: 'Matched for citizens aged 60+ within income limit',
    },
    matchScore: (answers: EligibilityAnswers) => {
      if (answers.ageGroup === '60+' || answers.occupation === 'senior_retired') {
        return { eligible: answers.incomeBand !== 'above_2_5l', reasonKey: 'senior' };
      }
      return { eligible: false, reasonKey: 'senior' };
    },
  },
  {
    id: 'ayushman_bharat',
    category: 'health',
    requiredDocs: ['aadhaar', 'income_cert'],
    name: {
      hi: 'आयुष्मान भारत (पीएम-जेएवाई) स्वास्थ्य सुरक्षा',
      ta: 'ஆயுஷ்மான் பாரத் மருத்துவக் காப்பீடு',
      bn: 'আয়ুষ্মান ভারত স্বাস্থ্য সুরক্ষা',
      mr: 'आयुष्मान भारत आरोग्य विमा योजना',
      en: 'Ayushman Bharat Health Cover (PM-JAY)',
    },
    department: {
      hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण',
      ta: 'தேசிய சுகாதார ஆணையம்',
      bn: 'জাতীয় স্বাস্থ্য কর্তৃপক্ষ',
      mr: 'राष्ट्रीय आरोग्य प्राधिकरण',
      en: 'National Health Authority',
    },
    benefitAmount: {
      hi: '₹5,00,000 / वर्ष तक मुफ़्त इलाज',
      ta: '₹5,00,000 / ஆண்டு இலவச சிகிச்சை',
      bn: 'বছরে ₹৫,০০,০০০ পর্যন্ত বিনামূল্যে চিকিৎসা',
      mr: '₹५,००,००० / वर्ष मोफत उपचार',
      en: 'Up to ₹5,00,000 / year cashless care',
    },
    shortDescription: {
      hi: 'सरकारी और सूचीबद्ध निजी अस्पतालों में बिना पैसे दिए भर्ती व इलाज की सुविधा।',
      ta: 'அரசு மற்றும் பதிவு செய்யப்பட்ட தனியார் மருத்துவமனைகளில் கட்டணமில்லா சிகிச்சை.',
      bn: 'সরকারি ও তালিকাভুক্ত বেসরকারি হাসপাতালে সম্পূর্ণ বিনামূল্যে চিকিৎসা ও ভর্তি।',
      mr: 'सरकारी आणि निवडक खाजगी रुग्णालयांत मोफत उपचार आणि शस्त्रक्रिया.',
      en: 'Cashless hospitalisation and treatment across public and empanelled hospitals.',
    },
    whyEligibleDefault: {
      hi: 'परिवार की वार्षिक आय पात्रता सीमा में है',
      ta: 'குடும்ப வருமான வரம்பிற்குள் உள்ளது',
      bn: 'পরিবারের আয় যোগ্যতার সীমায় রয়েছে',
      mr: 'कुटुंबाचे उत्पन्न पात्रता मर्यादेत आहे',
      en: 'Household income qualifies for cashless family coverage',
    },
    matchScore: (answers: EligibilityAnswers) => ({
      eligible: answers.incomeBand !== 'above_2_5l',
      reasonKey: 'income',
    }),
  },
  {
    id: 'pm_kisan',
    category: 'farming',
    requiredDocs: ['aadhaar', 'land_record', 'bank_passbook'],
    name: {
      hi: 'पीएम-किसान सम्मान निधि',
      ta: 'பிஎம்-கிசான் விவசாயி உதவித்தொகை',
      bn: 'পিএম-কিষাণ সম্মান নিধি',
      mr: 'पीएम-किसान सन्मान निधी',
      en: 'PM-KISAN Farmer Income Support',
    },
    department: {
      hi: 'कृषि एवं किसान कल्याण मंत्रालय',
      ta: 'வேளாண்மை மற்றும் உழவர் நலத்துறை',
      bn: 'কৃষি ও কৃষক কল্যাণ দপ্তর',
      mr: 'कृषी आणि शेतकरी कल्याण मंत्रालय',
      en: 'Ministry of Agriculture & Farmers Welfare',
    },
    benefitAmount: {
      hi: '₹6,000 / वर्ष (3 किस्तों में)',
      ta: '₹6,000 / ஆண்டு (3 தவணைகள்)',
      bn: '₹৬,০০০ / বছর (৩টি কিস্তিতে)',
      mr: '₹६,००० / वर्ष (३ हप्त्यांत)',
      en: '₹6,000 / year (3 installments)',
    },
    shortDescription: {
      hi: 'किसान परिवारों को खेती के खर्च के लिए हर चार महीने में ₹2,000 सीधे खाते में।',
      ta: 'விவசாய குடும்பங்களுக்கு நான்கு மாதங்களுக்கு ஒருமுறை ₹2,000 நேரடி வங்கி உதவி.',
      bn: 'কৃষক পরিবারগুলোকে চাষের খরচের জন্য প্রতি ৪ মাসে ₹২,০০০ সরাসরি ব্যাংকে।',
      mr: 'शेतकरी कुटुंबांना शेती खर्चासाठी दर ४ महिन्यांनी ₹२,००० थेट खात्यात.',
      en: 'Direct ₹2,000 every four months to support seeds, fertiliser, and farm needs.',
    },
    whyEligibleDefault: {
      hi: 'कृषि व्यवसाय और ग्रामीण निवास के आधार पर पात्र',
      ta: 'விவசாயத் தொழில் அடிப்படையில் தகுதி',
      bn: 'কৃষি পেশা ও গ্রামীণ ঠিকানার ভিত্তিতে যোগ্য',
      mr: 'शेती व्यवसाय आणि ग्रामीण वास्तव्यानुसार पात्र',
      en: 'Matched for farming occupation and rural residence',
    },
    matchScore: (answers: EligibilityAnswers) => ({
      eligible: answers.occupation === 'farmer' || answers.area === 'rural',
      reasonKey: 'farmer',
    }),
  },
  {
    id: 'pm_ujjwala',
    category: 'housing',
    requiredDocs: ['aadhaar', 'income_cert', 'bank_passbook'],
    name: {
      hi: 'प्रधानमंत्री उज्ज्वला रसोई गैस योजना',
      ta: 'உஜ்வாலா இலவச சமையல் எரிவாயு திட்டம்',
      bn: 'প্রধানমন্ত্রী উজ্জ্বলা রান্নার গ্যাস প্রকল্প',
      mr: 'प्रधानमंत्री उज्ज्वला गॅस योजना',
      en: 'PM Ujjwala Clean Cooking Gas Support',
    },
    department: {
      hi: 'पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय',
      ta: 'எரிபொருள் மற்றும் இயற்கை எரிவாயு துறை',
      bn: 'পেট্রোলিয়াম ও প্রাকৃতিক গ্যাস দপ্তর',
      mr: 'पेट्रोलियम व नैसर्गिक वायू मंत्रालय',
      en: 'Ministry of Petroleum & Natural Gas',
    },
    benefitAmount: {
      hi: 'मुफ़्त कनेक्शन + ₹300 सब्सिडी / सिलेंडर',
      ta: 'இலவச இணைப்பு + ₹300 மானியம்',
      bn: 'বিনামূল্যে সংযোগ + ₹৩০০ ভর্তুকি',
      mr: 'मोफत जोडणी + ₹३०० अनुदान / सिलेंडर',
      en: 'Free connection + ₹300 subsidy / cylinder',
    },
    shortDescription: {
      hi: 'बिना सुरक्षा जमा के नया रसोई गैस कनेक्शन, पहला सिलेंडर और चूल्हा सहायता।',
      ta: 'வைப்புத்தொகை இல்லாத புதிய சமையல் எரிவாயு இணைப்பு மற்றும் மானியம்.',
      bn: 'জামানত ছাড়াই নতুন রান্নার গ্যাস সংযোগ ও প্রথম সিলিন্ডার সহায়তা।',
      mr: 'अनामत रकमेविना नवीन गॅस जोडणी आणि प्रत्येक सिलेंडरवर अनुदान.',
      en: 'Deposit-free LPG gas connection and refill subsidy for lower-income homes.',
    },
    whyEligibleDefault: {
      hi: 'घरेलू आय मानदंड के अंतर्गत पात्र',
      ta: 'வருமான வரம்பின் கீழ் தகுதி',
      bn: 'পারিবারিক আয়ের মানদণ্ডে যোগ্য',
      mr: 'कौटुंबिक उत्पन्न मर्यादेनुसार पात्र',
      en: 'Eligible under household income support criteria',
    },
    matchScore: (answers: EligibilityAnswers) => ({
      eligible: answers.incomeBand === 'under_1l' || answers.occupation === 'homemaker_other',
      reasonKey: 'income',
    }),
  },
  {
    id: 'pm_awas_gramin',
    category: 'housing',
    requiredDocs: ['aadhaar', 'income_cert', 'bank_passbook'],
    name: {
      hi: 'पीएम आवास योजना (पक्का घर सहायता)',
      ta: 'பிரதமர் வீடு கட்டும் உதவித் திட்டம்',
      bn: 'প্রধানমন্ত্রী আবাস যোজনা (পাকা বাড়ি)',
      mr: 'पंतप्रधान आवास योजना (घरकुल मदत)',
      en: 'PM Awas Yojana — Pucca Home Grant',
    },
    department: {
      hi: 'आवास एवं ग्रामीण विकास मंत्रालय',
      ta: 'ஊரக வளர்ச்சி மற்றும் வீட்டுவசதி துறை',
      bn: 'আবাসন ও গ্রামোন্নয়ন দপ্তর',
      mr: 'ग्रामविकास व गृहनिर्माण विभाग',
      en: 'Ministry of Housing & Rural Development',
    },
    benefitAmount: {
      hi: '₹1,20,000 – ₹2,50,000 निर्माण सहायता',
      ta: '₹1,20,000 – ₹2,50,000 வீடு கட்ட உதவி',
      bn: '₹১,২০,০০০ – ₹২,৫০,০০০ বাড়ি তৈরির অনুদান',
      mr: '₹१,२०,००० – ₹२,५०,००० घरकुल अनुदान',
      en: '₹1,20,000 – ₹2,50,000 construction grant',
    },
    shortDescription: {
      hi: 'कच्चे घर वाले परिवारों को पक्का, सुरक्षित घर बनाने के लिए किस्तों में आर्थिक मदद।',
      ta: 'குடிசை வீடுகளில் வசிக்கும் குடும்பங்களுக்குப் பாதுகாப்பான வீடு கட்ட நிதியுதவி.',
      bn: 'কাঁচা বাড়ির পরিবারগুলোর জন্য পাকা ও নিরাপদ বাড়ি নির্মাণে আর্থিক অনুদান।',
      mr: 'कच्चे घर असलेल्या कुटुंबांना पक्के घर बांधण्यासाठी टप्प्याटप्प्याने आर्थिक मदत.',
      en: 'Phased financial grant to build a weather-safe pucca home for eligible families.',
    },
    whyEligibleDefault: {
      hi: 'आय और आवासीय श्रेणी के अनुसार उपयुक्त',
      ta: 'வருமானம் மற்றும் வசிப்பிட அடிப்படையில் தகுதி',
      bn: 'আয় ও আবাসন মানদণ্ডে উপযুক্ত',
      mr: 'उत्पन्न आणि निवास गटानुसार पात्र',
      en: 'Matches household income and housing need criteria',
    },
    matchScore: (answers: EligibilityAnswers) => ({
      eligible: answers.incomeBand !== 'above_2_5l' && answers.area !== null,
      reasonKey: 'general',
    }),
  },
];

export const INITIAL_APPLICATIONS: ApplicationRecord[] = [
  {
    referenceId: 'JS-2026-47903',
    schemeId: 'old_age_pension',
    submittedAt: '18 Nov 2026',
    overallStatus: 'action_required',
    officerOffice: {
      hi: 'ब्लॉक विकास कार्यालय, सीतापुर',
      ta: 'வட்டார வளர்ச்சி அலுவலகம், மதுரை',
      bn: 'ব্লক উন্নয়ন দপ্তর, বর্ধমান',
      mr: 'पंचायत समिती कार्यालय, सातारा',
      en: 'Block Welfare Office · District Centre',
    },
    documents: {
      aadhaar: {
        docId: 'aadhaar',
        status: 'uploaded',
        fileName: 'aadhaar_front.jpg',
        fileSize: '420 KB',
        previewDataUrl: generateSampleDocDataUrl('AADHAAR CARD', 'XXXX-XXXX-4821', '#0B2545'),
        uploadedAt: '18 Nov 2026',
      },
      age_proof: {
        docId: 'age_proof',
        status: 'uploaded',
        fileName: 'voter_id_age.jpg',
        fileSize: '380 KB',
        previewDataUrl: generateSampleDocDataUrl('VOTER ID', 'DOB: 1961 · AGE 65', '#0F5132'),
        uploadedAt: '18 Nov 2026',
      },
      bank_passbook: {
        docId: 'bank_passbook',
        status: 'action_required',
        fileName: 'passbook_blur.jpg',
        fileSize: '215 KB',
        previewDataUrl: generateSampleDocDataUrl('BANK PASSBOOK', 'AC •••• 9140', '#C2410C', true),
        uploadedAt: '18 Nov 2026',
        issueNote: {
          hi: 'खाता संख्या साफ़ नहीं दिख रही — कृपया दुबारा अपलोड करें',
          ta: 'கணக்கு எண் தெளிவாக இல்லை — மீண்டும் பதிவேற்றவும்',
          bn: 'অ্যাকাউন্ট নম্বর ঝাপসা — অনুগ্রহ করে আবার আপলোড করুন',
          mr: 'खाते क्रमांक अस्पष्ट आहे — कृपया पुन्हा अपलोड करा',
          en: 'Account number is blurry — please upload a clearer photo',
        },
      },
    },
    timeline: [
      {
        id: 'submitted',
        label: {
          hi: 'आवेदन प्राप्त हुआ',
          ta: 'விண்ணப்பம் பெறப்பட்டது',
          bn: 'আবেদন গৃহীত হয়েছে',
          mr: 'अर्ज प्राप्त झाला',
          en: 'Application Received',
        },
        detail: {
          hi: 'ऑनलाइन पंजीकरण सफलतापूर्वक दर्ज',
          ta: 'விண்ணப்பம் கணினியில் பதிவு செய்யப்பட்டது',
          bn: 'অনলাইন নথিভুক্তি সম্পন্ন হয়েছে',
          mr: 'ऑनलाइन नोंदणी यशस्वी झाली',
          en: 'Digital form logged in citizen registry',
        },
        dateText: '18 Nov 2026',
        state: 'completed',
      },
      {
        id: 'doc_check',
        label: {
          hi: 'दस्तावेज़ जाँच (सुधार आवश्यक)',
          ta: 'ஆவண சரிபார்ப்பு (கவனம் தேவை)',
          bn: 'নথি যাচাই (সংশোধন প্রয়োজন)',
          mr: 'कागदपत्र तपासणी (सुधारणा हवी)',
          en: 'Document Check (Action Needed)',
        },
        detail: {
          hi: 'बैंक पासबुक का साफ़ फ़ोटो नीचे से अपलोड करें',
          ta: 'வங்கி பாஸ்புக் படத்தைக் கீழே மீண்டும் பதிவேற்றவும்',
          bn: 'ব্যাংক পাসবুকের স্পষ্ট ছবি নিচে আপলোড করুন',
          mr: 'बँक पासबुकचा स्पष्ट फोटो खाली पुन्हा अपलोड करा',
          en: 'Re-upload clear bank passbook photo below',
        },
        dateText: '22 Nov 2026',
        state: 'action_required',
      },
      {
        id: 'officer_review',
        label: {
          hi: 'अधिकारी स्वीकृति',
          ta: 'அதிகாரி ஒப்புதல்',
          bn: 'অফিসার অনুমোদন',
          mr: 'अधिकारी मंजुरी',
          en: 'Block Officer Approval',
        },
        detail: {
          hi: 'दस्तावेज़ जाँच पूरी होने के बाद प्रारंभ होगा',
          ta: 'ஆவண சரிபார்ப்பு முடிந்ததும் தொடங்கும்',
          bn: 'নথি যাচাইয়ের পর শুরু হবে',
          mr: 'कागदपत्र तपासणीनंतर सुरू होईल',
          en: 'Starts once document check passes',
        },
        dateText: 'Pending',
        state: 'upcoming',
      },
      {
        id: 'payout',
        label: {
          hi: 'सीधे खाते में राशि',
          ta: 'வங்கிக் கணக்கில் பணம்',
          bn: 'ব্যাংক অ্যাকাউন্টে টাকা',
          mr: 'थेट बँक खात्यात रक्कम',
          en: 'Direct Bank Transfer',
        },
        detail: {
          hi: 'हर महीने की 5 तारीख को ₹1,200',
          ta: 'மாதம் 5 ஆம் தேதி ₹1,200',
          bn: 'প্রতি মাসের ৫ তারিখে ₹১,২০০',
          mr: 'दर महिन्याच्या ५ तारखेला ₹१,२००',
          en: 'Monthly ₹1,200 sent directly to bank account',
        },
        dateText: 'Upcoming',
        state: 'upcoming',
      },
    ],
  },
  {
    referenceId: 'JS-2026-48219',
    schemeId: 'ayushman_bharat',
    submittedAt: '24 Nov 2026',
    overallStatus: 'in_review',
    officerOffice: {
      hi: 'जिला स्वास्थ्य सहायता केंद्र',
      ta: 'மாவட்ட சுகாதார உதவி மையம்',
      bn: 'জেলা স্বাস্থ্য সহায়তা কেন্দ্র',
      mr: 'जिल्हा आरोग्य मदत केंद्र',
      en: 'District Health Facilitation Desk',
    },
    documents: {
      aadhaar: {
        docId: 'aadhaar',
        status: 'uploaded',
        fileName: 'aadhaar_verified.jpg',
        fileSize: '410 KB',
        previewDataUrl: generateSampleDocDataUrl('AADHAAR CARD', 'XXXX-XXXX-4821', '#0B2545'),
        uploadedAt: '24 Nov 2026',
      },
      income_cert: {
        docId: 'income_cert',
        status: 'uploaded',
        fileName: 'ration_card_2026.jpg',
        fileSize: '510 KB',
        previewDataUrl: generateSampleDocDataUrl('RATION / INCOME', 'FAMILY ID #109', '#0F5132'),
        uploadedAt: '24 Nov 2026',
      },
    },
    timeline: [
      {
        id: 'submitted',
        label: {
          hi: 'आवेदन प्राप्त हुआ',
          ta: 'விண்ணப்பம் பெறப்பட்டது',
          bn: 'আবেদন গৃহীত হয়েছে',
          mr: 'अर्ज प्राप्त झाला',
          en: 'Application Received',
        },
        detail: {
          hi: 'सभी दस्तावेज़ संलग्न कर दिए गए',
          ta: 'அனைத்து ஆவணங்களும் இணைக்கப்பட்டுள்ளன',
          bn: 'সব নথি সংযুক্ত করা হয়েছে',
          mr: 'सर्व कागदपत्रे जोडली आहेत',
          en: 'All required documents attached',
        },
        dateText: '24 Nov 2026',
        state: 'completed',
      },
      {
        id: 'doc_check',
        label: {
          hi: 'दस्तावेज़ सत्यापित',
          ta: 'ஆவணங்கள் சரிபார்க்கப்பட்டன',
          bn: 'নথি যাচাই সম্পন্ন',
          mr: 'कागदपत्रे तपासली',
          en: 'Documents Verified',
        },
        detail: {
          hi: 'आधार व आय प्रमाण साफ़ और मान्य पाए गए',
          ta: 'ஆதார் மற்றும் வருமானச் சான்று சரிபார்க்கப்பட்டது',
          bn: 'আধার ও আয়ের শংসাপত্র সঠিক পাওয়া গেছে',
          mr: 'आधार व उत्पन्नाचा दाखला वैध ठरला',
          en: 'Aadhaar and income record verified clearly',
        },
        dateText: '25 Nov 2026',
        state: 'completed',
      },
      {
        id: 'officer_review',
        label: {
          hi: 'अधिकारी समीक्षा जारी',
          ta: 'அதிகாரி ஆய்வு நடைபெறுகிறது',
          bn: 'অফিসার পর্যালোচনা চলছে',
          mr: 'अधिकारी तपासणी सुरू',
          en: 'Officer Review in Progress',
        },
        detail: {
          hi: 'लगभग 3 कार्य दिवसों में कार्ड जारी होगा',
          ta: 'சுமார் 3 நாட்களில் அட்டை வழங்கப்படும்',
          bn: 'প্রায় ৩ কর্মদিবসের মধ্যে কার্ড তৈরি হবে',
          mr: 'अंदाजे ३ दिवसांत कार्ड मंजूर होईल',
          en: 'Estimated completion in 3 working days',
        },
        dateText: '27 Nov 2026',
        state: 'current',
      },
      {
        id: 'payout',
        label: {
          hi: 'स्वास्थ्य कार्ड सक्रिय',
          ta: 'மருத்துவ அட்டை செயல்பாடு',
          bn: 'স্বাস্থ্য কার্ড সক্রিয়করণ',
          mr: 'आरोग्य कार्ड सक्रिय',
          en: 'Digital Health Card Ready',
        },
        detail: {
          hi: 'SMS और इस ऐप में कार्ड डाउनलोड उपलब्ध होगा',
          ta: 'SMS மற்றும் இந்த செயலியில் அட்டை கிடைக்கும்',
          bn: 'SMS এবং এই অ্যাপে কার্ড ডাউনলোড করা যাবে',
          mr: 'SMS आणि या अ‍ॅपमध्ये कार्ड उपलब्ध होईल',
          en: 'Downloadable e-card will appear right here',
        },
        dateText: 'Upcoming',
        state: 'upcoming',
      },
    ],
  },
];
