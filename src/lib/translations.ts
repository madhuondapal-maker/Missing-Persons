export type Language = "en" | "bn" | "hi";

export interface Translations {
  appName: string;
  tagline: string;
  badge: string;
  nav: {
    home: string;
    report: string;
    search: string;
    social: string;
    about: string;
    admin: string;
    emergencySos: string;
  };
  hero: {
    title: string;
    subtitle: string;
    reportBtn: string;
    searchBtn: string;
  };
  stats: {
    activeCases: string;
    solvedCases: string;
    pendingCases: string;
    totalCases: string;
    viewAll: string;
  };
  search: {
    title: string;
    searchPlaceholder: string;
    stateFilter: string;
    allStates: string;
    genderFilter: string;
    allGenders: string;
    statusFilter: string;
    allStatuses: string;
    noResults: string;
    viewDetails: string;
    reportSighting: string;
  };
  sosModal: {
    title: string;
    confirmText: string;
    call112: string;
    cancel: string;
    warning: string;
  };
  legalNotice: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "SMART MISSING DIARY",
    tagline: "Every Missing Person Deserves to Be Found.",
    badge: "AI-Assisted Public Missing Person Assistance Platform | India",
    nav: {
      home: "Home",
      report: "Report Missing Person",
      search: "Search Cases",
      social: "Social Awareness",
      about: "About",
      admin: "Police Portal",
      emergencySos: "SOS – EMERGENCY HELP",
    },
    hero: {
      title: "HELP FIND SOMEONE. EVERY SECOND MATTERS.",
      subtitle:
        "A centralized AI-assisted platform to report missing persons, share verified information and help families reconnect with their loved ones across India.",
      reportBtn: "REPORT A MISSING PERSON",
      searchBtn: "SEARCH MISSING PERSONS",
    },
    stats: {
      activeCases: "Active Cases",
      solvedCases: "Solved Cases",
      pendingCases: "Pending Review",
      totalCases: "Total Registered",
      viewAll: "Click to filter cases",
    },
    search: {
      title: "National Missing Persons Directory",
      searchPlaceholder: "Search by Name, App ID (e.g. SMD-2026-000001), District...",
      stateFilter: "State / UT",
      allStates: "All India",
      genderFilter: "Gender",
      allGenders: "All Genders",
      statusFilter: "Case Status",
      allStatuses: "All Statuses",
      noResults: "No matching missing person reports found.",
      viewDetails: "View Case & Poster",
      reportSighting: "Report Sighting",
    },
    sosModal: {
      title: "Emergency Police & Rescue Hotline",
      confirmText: "Do you need immediate emergency assistance? Dialing National Emergency Helpline 112.",
      call112: "CALL 112 NOW",
      cancel: "Cancel",
      warning:
        "Use this facility only for genuine emergencies. Misuse of emergency services may have legal consequences under applicable laws.",
    },
    legalNotice:
      "Submitting false information, impersonating another person or intentionally misusing this platform may result in legal action under applicable Indian laws. This platform is an AI-assisted prototype and does not replace an official police complaint, FIR or Missing Person Diary.",
  },
  bn: {
    appName: "স্মার্ট মিসিং ডায়েরি",
    tagline: "প্রতিটি নিখোঁজ মানুষের বাড়ি ফেরার অধিকার আছে।",
    badge: "এআই-চালিত জাতীয় নিখোঁজ ব্যক্তি সহায়তা প্ল্যাটফর্ম | ভারত",
    nav: {
      home: "হোম",
      report: "নিখোঁজ ব্যক্তির রিপোর্ট করুন",
      search: "কেস অনুসন্ধান",
      social: "সামাজিক সচেতনতা",
      about: "আমাদের সম্পর্কে",
      admin: "পুলিশ পোর্টাল",
      emergencySos: "এস ও এস – জরুরি সহায়তা",
    },
    hero: {
      title: "প্রিয়জনকে খুঁজে পেতে সাহায্য করুন। প্রতিটি সেকেন্ড মূল্যবান।",
      subtitle:
        "নিখোঁজ ব্যক্তিদের বিবরণ নথিভুক্ত করতে, যাচাইকৃত তথ্য দ্রুত ছড়িয়ে দিতে এবং পরিবারগুলিকে একত্রিত করতে একটি কেন্দ্রীভূত এআই-সহায়তাপ্রাপ্ত ডিজিটাল প্ল্যাটফর্ম।",
      reportBtn: "নিখোঁজের রিপোর্ট নথিভুক্ত করুন",
      searchBtn: "নিখোঁজ ব্যক্তি সন্ধান করুন",
    },
    stats: {
      activeCases: "সক্রিয় কেস",
      solvedCases: "সমাধানকৃত কেস",
      pendingCases: "যাচাই প্রক্রিয়াধীন",
      totalCases: "মোট নথিভুক্ত কেস",
      viewAll: "কেস তালিকা দেখতে ক্লিক করুন",
    },
    search: {
      title: "জাতীয় নিখোঁজ ব্যক্তি অনুসন্ধান তালিকা",
      searchPlaceholder: "নাম, অ্যাপ্লিকেশন আইডি (উদাঃ SMD-2026-000001), জেলা দিয়ে খুঁজুন...",
      stateFilter: "রাজ্য / কেন্দ্রশাসিত অঞ্চল",
      allStates: "সমগ্র ভারত",
      genderFilter: "লিঙ্গ",
      allGenders: "সকল",
      statusFilter: "কেসের স্থিতি",
      allStatuses: "সকল অবস্থা",
      noResults: "কোন মিল পাওয়া যায়নি।",
      viewDetails: "সম্পূর্ণ বিবরণ ও পোস্টার",
      reportSighting: "দেখতে পেয়েছেন? জানান",
    },
    sosModal: {
      title: "জরুরি পুলিশ ও উদ্ধার সহায়তা",
      confirmText: "আপনার কি তাৎক্ষণিক জরুরি সাহায্য প্রয়োজন? জাতীয় জরুরি নম্বর ১১২-এ কল করা হচ্ছে।",
      call112: "১১২ নম্বরে কল করুন",
      cancel: "বাতিল করুন",
      warning:
        "এই পরিষেবাটি কেবলমাত্র প্রকৃত জরুরি অবস্থার জন্য ব্যবহার করুন। জরুরি পরিষেবার অপব্যবহার ভারতীয় আইন অনুযায়ী শাস্তিযোগ্য অপরাধ।",
    },
    legalNotice:
      "মিথ্যা তথ্য দেওয়া, কারও পরিচয় নকল করা বা এই প্ল্যাটফর্মের অপব্যবহার করলে ভারতীয় আইন অনুযায়ী শাস্তিমূলক ব্যবস্থা নেওয়া হতে পারে। এটি একটি এআই-সহায়ক প্রোটোটাইপ এবং এটি আনুষ্ঠানিক পুলিশ ডায়েরি বা এফআইআরের বিকল্প নয়।",
  },
  hi: {
    appName: "स्मार्ट मिसिंग डायरी",
    tagline: "हर लापता व्यक्ति को घर लौटने का हक है।",
    badge: "एआई-संचालित राष्ट्रीय लापता व्यक्ति सहायता मंच | भारत",
    nav: {
      home: "होम",
      report: "लापता व्यक्ति की रिपोर्ट दर्ज करें",
      search: "केस खोजें",
      social: "सामाजिक जागरूकता",
      about: "हमारे बारे में",
      admin: "पुलिस पोर्टल",
      emergencySos: "एसओएस – आपातकालीन सहायता",
    },
    hero: {
      title: "अपनों को खोजने में मदद करें। हर सेकंड कीमती है।",
      subtitle:
        "लापता व्यक्तियों की रिपोर्ट दर्ज करने, सत्यापित जानकारी साझा करने और परिवारों को फिर से मिलाने के लिए एक केंद्रीकृत एआई-सहायता प्राप्त राष्ट्रीय डिजिटल मंच।",
      reportBtn: "लापता रिपोर्ट दर्ज करें",
      searchBtn: "लापता व्यक्ति खोजें",
    },
    stats: {
      activeCases: "सक्रिय मामले",
      solvedCases: "सुलझाए गए मामले",
      pendingCases: "सत्यापन प्रक्रियाधीन",
      totalCases: "कुल दर्ज मामले",
      viewAll: "मामले देखने के लिए क्लिक करें",
    },
    search: {
      title: "राष्ट्रीय लापता व्यक्ति खोज निर्देशिका",
      searchPlaceholder: "नाम, आवेदन संख्या (जैसे SMD-2026-000001), जिला द्वारा खोजें...",
      stateFilter: "राज्य / केंद्र शासित प्रदेश",
      allStates: "संपूर्ण भारत",
      genderFilter: "लिंग",
      allGenders: "सभी लिंग",
      statusFilter: "केस की स्थिति",
      allStatuses: "सभी स्थितियां",
      noResults: "कोई रिपोर्ट नहीं मिली।",
      viewDetails: "विवरण और अलर्ट पोस्टर",
      reportSighting: "क्या आपने देखा? रिपोर्ट करें",
    },
    sosModal: {
      title: "आपातकालीन पुलिस एवं बचाव सेवा",
      confirmText: "क्या आपको तत्काल आपातकालीन सहायता की आवश्यकता है? राष्ट्रीय आपातकालीन हेल्पलाइन 112 डायल किया जा रहा है।",
      call112: "112 पर अभी कॉल करें",
      cancel: "रद्द करें",
      warning:
        "इस सुविधा का उपयोग केवल वास्तविक आपात स्थिति के लिए करें। आपातकालीन सेवाओं का दुरुपयोग भारतीय कानून के तहत दंडनीय हो सकता है।",
    },
    legalNotice:
      "झूठी जानकारी देना, किसी अन्य व्यक्ति का रूप धारण करना या जानबूझकर दुरुपयोग करना भारतीय कानून के तहत दंडनीय अपराध है। यह मंच एक एआई-सहायता प्राप्त प्रोटोटाइप है और आधिकारिक पुलिस शिकायत या एफआईआर का विकल्प नहीं है।",
  },
};
