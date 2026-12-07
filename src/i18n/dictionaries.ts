export type Lang = 'en' | 'hi';

export type ServiceCategory = 'business' | 'community' | 'events' | 'special';

const en = {
  meta: {
    title: 'Security Guard Services in Kanpur | CISS – PSARA Licensed Agency',
    description:
      'PSARA-licensed security agency in Kanpur since 2004. Police-verified security guards, armed guards, lady guards, bouncers and industrial security. Call +91 84179 81064.',
  },

  nav: {
    links: [
      { id: 'services', label: 'Services' },
      { id: 'why-us', label: 'Why CISS' },
      { id: 'process', label: 'How we work' },
      { id: 'about', label: 'About' },
      { id: 'contact', label: 'Contact' },
    ],
    cta: 'Get a quote',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchTo: 'हिन्दी',
    switchLabel: 'हिन्दी में देखें',
    home: 'CISS home',
  },

  hero: {
    badge: 'PSARA licensed · Serving Kanpur since 2004',
    titleAccent: 'Uncompromising',
    titleRest: 'security guards in Kanpur.',
    sub: 'Elite security personnel, armed protection and industrial surveillance — trusted by Kanpur’s leading businesses and residential estates for over two decades.',
    primary: 'Get a free assessment',
    secondary: 'Explore services',
    trust: ['Police-verified guards', 'Ex-defence leadership', '24/7 control room'],
    imageAlt: 'Three CISS security guards in uniform',
    floatTop: { title: 'Quick Response Team', text: 'On standby 24/7' },
    floatBottom: { title: 'PSARA licensed', text: 'Fully compliant agency' },
    stats: [
      { value: 20, suffix: '+', label: 'Years of experience' },
      { value: 500, suffix: '+', label: 'Trained guards' },
      { value: 100, suffix: '+', label: 'Clients served' },
      { value: 24, suffix: '/7', label: 'Support & monitoring' },
    ],
  },

  services: {
    eyebrow: 'Services',
    title: 'Protection for every kind of premises',
    intro:
      'We don’t just provide guards — we provide peace of mind. Trusted security services across Kanpur, with every deployment tailored to your site and its risks.',
    tabs: {
      all: 'All',
      business: 'Business',
      community: 'Homes & institutions',
      events: 'Events & VIP',
      special: 'Specialised',
    },
    cta: 'Request a quote',
    items: [
      { id: 'industrial', category: 'business', title: 'Industrial & Factory Security', description: 'Industrial-grade protection including gate management, material checks and perimeter patrols.' },
      { id: 'corporate', category: 'business', title: 'Corporate & Office Security', description: 'Professional front-desk security and premises monitoring for corporate offices.' },
      { id: 'bank', category: 'business', title: 'Bank & ATM Security', description: 'High-level armed and unarmed security for financial institutions and ATMs.' },
      { id: 'hotel', category: 'business', title: 'Hotel & Hospitality Security', description: 'Guest safety, luggage scanning and lobby management for hotels and restaurants.' },
      { id: 'mall', category: 'business', title: 'Mall & Cinema Hall Security', description: 'Public-area surveillance and crowd management.' },
      { id: 'residential', category: 'community', title: 'Residential & Apartment Security', description: '24/7 safety for gated communities, apartments and private residences.' },
      { id: 'school', category: 'community', title: 'School & College Security', description: 'A safe, secure environment for students and staff in educational institutions.' },
      { id: 'construction', category: 'community', title: 'Construction & Property Security', description: 'Protection for construction sites, farm houses and vacant properties.' },
      { id: 'general', category: 'community', title: '24/7 General Security Guard', description: 'Round-the-clock security personnel for any general-purpose requirement.' },
      { id: 'events', category: 'events', title: 'Events & Wedding Security', description: 'Crowd control, guest management and VIP escorting for large events and weddings.' },
      { id: 'bouncers', category: 'events', title: 'Bouncers & VIP Protection', description: 'Trained bouncers for clubs, private parties and personal security.' },
      { id: 'cashvan', category: 'special', title: 'Cash Van Services', description: 'Secure cash-in-transit services with armed guards.' },
      { id: 'women', category: 'special', title: 'Women Security Guards', description: 'Specially trained lady guards for frisking and female-staffed environments.' },
      { id: 'exservicemen', category: 'special', title: 'Ex-Servicemen Supervisors', description: 'Experienced former service personnel for high-stakes security supervision.' },
    ] as { id: string; category: ServiceCategory; title: string; description: string }[],
  },

  gallery: {
    eyebrow: 'On duty',
    title: 'Our people, on the ground',
    intro: 'A look at CISS guards deployed across factories, offices, banks, retail and residential sites.',
    prev: 'Previous photos',
    next: 'Next photos',
    close: 'Close',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    open: 'View photo',
    captions: [
      'Factory floor team',
      'Gate & access control',
      'Corporate lobby',
      'Bank & ATM security',
      'Residential society',
      'Mall patrol',
      'Warehouse — armed guard',
      'Retail showroom',
      'Building entrance',
      'Apartment entrance',
      'Armed guard on post',
      'Guard post',
    ],
  },

  why: {
    eyebrow: 'Why CISS',
    title: 'Discipline you can see from day one',
    imageAlt: 'CISS guards lined up at an industrial site',
    imageTag: 'Led by ex-defence personnel',
    items: [
      { title: 'Ex-defence leadership', text: 'Founded and led by Mr. S.P. Singh Rawat (Ex-Indian Navy), bringing military-grade discipline to every post.' },
      { title: 'Rigorous vetting', text: 'Extensive background checks, police verification and physical fitness tests before anyone is deployed.' },
      { title: '24/7 rapid support', text: 'Round-the-clock control room monitoring, with a Quick Response Team (QRT) on standby.' },
      { title: '100% compliance', text: 'Fully licensed under PSARA, with all statutory compliances (PF, ESI) handled for hassle-free operations.' },
    ],
  },

  process: {
    eyebrow: 'How we work',
    title: 'From first call to fully staffed',
    steps: [
      { title: 'Free site assessment', text: 'We visit your premises, study the entry points and understand your risks.' },
      { title: 'Tailored security plan', text: 'You get a clear plan: number of guards, shifts, posts and responsibilities.' },
      { title: 'Deployment', text: 'Vetted, trained and uniformed guards take charge of your site.' },
      { title: 'Supervision & support', text: 'Regular supervisor checks and a 24/7 control room keep standards high.' },
    ],
  },

  about: {
    eyebrow: 'About CISS',
    statement:
      'Civil Industrial Security Services was founded with a single vision: to raise the standard of private security in Uttar Pradesh.',
    body: [
      'Security is not a one-size-fits-all solution. Whether it’s a busy mall that needs friendly crowd control or a remote factory that needs strict access protocols, we tailor every deployment to your specific risk profile.',
      'Our guards are not just watchers — they are trained responders.',
    ],
    imageAlt: 'A team of four CISS guards',
    founderName: 'Mr. S.P. Singh Rawat',
    founderRole: 'Founder · Ex-Indian Navy',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions clients ask us',
    items: [
      { q: 'Is CISS a licensed security agency?', a: 'Yes. Civil Industrial Security Services is licensed under the Private Security Agencies (Regulation) Act (PSARA), and we handle all statutory compliances, including PF and ESI, for every guard we deploy.' },
      { q: 'Where do you provide security guards?', a: 'Our head office is in Kidwai Nagar, Kanpur. We provide security guards for factories, offices, banks, hotels, schools, residential societies and events across Kanpur and Uttar Pradesh.' },
      { q: 'How are your guards verified and trained?', a: 'Every guard goes through background checks, police verification and physical fitness tests before deployment. Our leadership is ex-defence, so discipline and training follow military standards.' },
      { q: 'Do you provide armed guards, lady guards and bouncers?', a: 'Yes. Along with unarmed guards, we provide armed guards, specially trained women security guards, bouncers and VIP protection, cash van security and ex-servicemen supervisors.' },
      { q: 'How do I get a quote for security guards in Kanpur?', a: 'Call or WhatsApp us on +91 84179 81064, or send your requirement through the form on this page. We start with a free site assessment and then share a tailored plan with the number of guards, shifts and posts.' },
      { q: 'Are you available for urgent requirements?', a: 'Yes. Our control room works 24/7, and a Quick Response Team is on standby for urgent and short-notice requirements.' },
    ],
  },

  cta: {
    title: 'Need security in place quickly?',
    text: 'Talk to our team today. We’re available 24/7 for urgent requirements.',
    call: 'Call +91 84179 81064',
    quote: 'Request a quote',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Request a free assessment',
    intro: 'Tell us about your site and we’ll get back to you with a customised security plan.',
    officeLabel: 'Head office',
    address: ['Hargovind Niwas, 128/558, K-Block,', 'Kidwai Nagar, Kanpur, Uttar Pradesh 208011'],
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    hoursLabel: 'Office hours',
    hours: 'Mon – Sat, 9:00 am – 6:00 pm',
    urgent: 'Available 24/7 for urgent requirements',
    directions: 'Get directions',
    mapTitle: 'CISS head office on Google Maps',
    form: {
      title: 'Send us your requirement',
      name: 'Full name or company',
      phone: 'Phone number',
      service: 'Service needed',
      servicePlaceholder: 'Select a service',
      other: 'Other / not sure',
      message: 'Tell us about your requirement',
      submit: 'Send by email',
      submitWhatsapp: 'Send on WhatsApp',
      note: 'Opens WhatsApp or your email app with your details filled in.',
      greeting: 'Hello CISS, I have a security requirement.',
      success: 'Your email app should now open with your inquiry. If it doesn’t, call us on +91 84179 81064.',
      successWhatsapp: 'WhatsApp should now open with your inquiry ready to send. If it doesn’t, call us on +91 84179 81064.',
      again: 'Send another inquiry',
      subject: 'Security inquiry from website',
    },
  },

  footer: {
    tagline: 'Professional security solutions for a safer tomorrow. Licensed, trained and trusted.',
    navTitle: 'Explore',
    contactTitle: 'Contact',
    languageTitle: 'Language',
    company: 'Civil Industrial Security Services, Kanpur',
    rights: 'All rights reserved.',
  },

  callNow: 'Call now',

  whatsapp: {
    label: 'Chat on WhatsApp',
    short: 'WhatsApp',
    message: 'Hello CISS, I would like to enquire about security services.',
  },
};

export type Dict = typeof en;

const hi: Dict = {
  meta: {
    title: 'कानपुर में सिक्योरिटी गार्ड सेवाएँ | CISS – PSARA लाइसेंस प्राप्त एजेंसी',
    description:
      'कानपुर में 2004 से PSARA लाइसेंस प्राप्त सुरक्षा एजेंसी। पुलिस सत्यापित सिक्योरिटी गार्ड, सशस्त्र गार्ड, महिला गार्ड, बाउंसर और औद्योगिक सुरक्षा। कॉल करें +91 84179 81064।',
  },

  nav: {
    links: [
      { id: 'services', label: 'सेवाएँ' },
      { id: 'why-us', label: 'क्यों CISS' },
      { id: 'process', label: 'कार्यप्रणाली' },
      { id: 'about', label: 'हमारे बारे में' },
      { id: 'contact', label: 'संपर्क' },
    ],
    cta: 'कोटेशन पाएँ',
    openMenu: 'मेन्यू खोलें',
    closeMenu: 'मेन्यू बंद करें',
    switchTo: 'EN',
    switchLabel: 'View in English',
    home: 'CISS होम',
  },

  hero: {
    badge: 'PSARA लाइसेंस प्राप्त · 2004 से कानपुर की सेवा में',
    titleAccent: 'कानपुर में',
    titleRest: 'बेजोड़ सिक्योरिटी गार्ड सेवाएँ।',
    sub: 'अनुभवी सुरक्षा कर्मी, सशस्त्र सुरक्षा और औद्योगिक निगरानी — बीस वर्षों से अधिक समय से कानपुर के प्रमुख व्यवसायों और आवासीय परिसरों का भरोसा।',
    primary: 'निःशुल्क मूल्यांकन पाएँ',
    secondary: 'सेवाएँ देखें',
    trust: ['पुलिस सत्यापित गार्ड', 'पूर्व-सैन्य नेतृत्व', '24/7 कंट्रोल रूम'],
    imageAlt: 'वर्दी में CISS के तीन सुरक्षा गार्ड',
    floatTop: { title: 'क्विक रिस्पॉन्स टीम', text: '24/7 तैयार' },
    floatBottom: { title: 'PSARA लाइसेंस प्राप्त', text: 'पूर्ण अनुपालन वाली एजेंसी' },
    stats: [
      { value: 20, suffix: '+', label: 'वर्षों का अनुभव' },
      { value: 500, suffix: '+', label: 'प्रशिक्षित गार्ड' },
      { value: 100, suffix: '+', label: 'संतुष्ट ग्राहक' },
      { value: 24, suffix: '/7', label: 'सहायता और निगरानी' },
    ],
  },

  services: {
    eyebrow: 'सेवाएँ',
    title: 'हर तरह के परिसर के लिए सुरक्षा',
    intro:
      'हम सिर्फ़ गार्ड नहीं देते — हम निश्चिंतता देते हैं। पूरे कानपुर में भरोसेमंद सुरक्षा सेवाएँ, हर तैनाती आपके परिसर और उसके जोखिमों के अनुसार।',
    tabs: {
      all: 'सभी',
      business: 'व्यवसाय',
      community: 'घर और संस्थान',
      events: 'इवेंट और वीआईपी',
      special: 'विशेष सेवाएँ',
    },
    cta: 'कोटेशन माँगें',
    items: [
      { id: 'industrial', category: 'business', title: 'औद्योगिक और फ़ैक्टरी सुरक्षा', description: 'गेट प्रबंधन, माल की जाँच और परिधि गश्त सहित औद्योगिक स्तर की सुरक्षा।' },
      { id: 'corporate', category: 'business', title: 'कॉर्पोरेट और ऑफ़िस सुरक्षा', description: 'कॉर्पोरेट कार्यालयों के लिए पेशेवर फ्रंट-डेस्क सुरक्षा और परिसर की निगरानी।' },
      { id: 'bank', category: 'business', title: 'बैंक और एटीएम सुरक्षा', description: 'वित्तीय संस्थानों और एटीएम के लिए उच्च स्तरीय सशस्त्र और निहत्थी सुरक्षा।' },
      { id: 'hotel', category: 'business', title: 'होटल और हॉस्पिटैलिटी सुरक्षा', description: 'होटलों और रेस्टोरेंट के लिए अतिथि सुरक्षा, सामान की जाँच और लॉबी प्रबंधन।' },
      { id: 'mall', category: 'business', title: 'मॉल और सिनेमा हॉल सुरक्षा', description: 'सार्वजनिक स्थानों की निगरानी और भीड़ प्रबंधन।' },
      { id: 'residential', category: 'community', title: 'आवासीय और अपार्टमेंट सुरक्षा', description: 'गेटेड सोसाइटी, अपार्टमेंट और निजी आवासों के लिए 24/7 सुरक्षा।' },
      { id: 'school', category: 'community', title: 'स्कूल और कॉलेज सुरक्षा', description: 'शिक्षण संस्थानों में छात्रों और कर्मचारियों के लिए सुरक्षित वातावरण।' },
      { id: 'construction', category: 'community', title: 'निर्माण स्थल और संपत्ति सुरक्षा', description: 'निर्माण स्थलों, फ़ार्म हाउस और खाली संपत्तियों की सुरक्षा।' },
      { id: 'general', category: 'community', title: '24/7 सामान्य सुरक्षा गार्ड', description: 'किसी भी सामान्य आवश्यकता के लिए चौबीसों घंटे सुरक्षा कर्मी।' },
      { id: 'events', category: 'events', title: 'इवेंट और शादी सुरक्षा', description: 'बड़े आयोजनों और शादियों के लिए भीड़ नियंत्रण, अतिथि प्रबंधन और वीआईपी एस्कॉर्ट।' },
      { id: 'bouncers', category: 'events', title: 'बाउंसर और वीआईपी सुरक्षा', description: 'क्लब, निजी पार्टियों और व्यक्तिगत सुरक्षा के लिए प्रशिक्षित बाउंसर।' },
      { id: 'cashvan', category: 'special', title: 'कैश वैन सेवाएँ', description: 'सशस्त्र गार्डों के साथ सुरक्षित कैश-इन-ट्रांज़िट सेवाएँ।' },
      { id: 'women', category: 'special', title: 'महिला सुरक्षा गार्ड', description: 'तलाशी और महिला कर्मचारियों वाले स्थानों के लिए विशेष रूप से प्रशिक्षित महिला गार्ड।' },
      { id: 'exservicemen', category: 'special', title: 'पूर्व-सैनिक सुपरवाइज़र', description: 'उच्च ज़िम्मेदारी वाली सुरक्षा निगरानी के लिए अनुभवी पूर्व-सैनिक।' },
    ],
  },

  gallery: {
    eyebrow: 'ड्यूटी पर',
    title: 'मैदान पर हमारी टीम',
    intro: 'फ़ैक्टरियों, दफ़्तरों, बैंकों, रिटेल और आवासीय परिसरों में तैनात CISS गार्डों की एक झलक।',
    prev: 'पिछली तस्वीरें',
    next: 'अगली तस्वीरें',
    close: 'बंद करें',
    prevPhoto: 'पिछली तस्वीर',
    nextPhoto: 'अगली तस्वीर',
    open: 'तस्वीर देखें',
    captions: [
      'फ़ैक्टरी फ़्लोर टीम',
      'गेट और एक्सेस कंट्रोल',
      'कॉर्पोरेट लॉबी',
      'बैंक और एटीएम सुरक्षा',
      'आवासीय सोसाइटी',
      'मॉल में गश्त',
      'वेयरहाउस — सशस्त्र गार्ड',
      'रिटेल शोरूम',
      'भवन का प्रवेश द्वार',
      'अपार्टमेंट का प्रवेश द्वार',
      'ड्यूटी पर सशस्त्र गार्ड',
      'गार्ड पोस्ट',
    ],
  },

  why: {
    eyebrow: 'क्यों CISS',
    title: 'पहले दिन से दिखने वाला अनुशासन',
    imageAlt: 'औद्योगिक परिसर में कतार में खड़े CISS गार्ड',
    imageTag: 'पूर्व-सैन्य कर्मियों के नेतृत्व में',
    items: [
      { title: 'पूर्व-सैन्य नेतृत्व', text: 'श्री एस.पी. सिंह रावत (पूर्व भारतीय नौसेना) द्वारा स्थापित और संचालित — हर पोस्ट पर सैन्य स्तर का अनुशासन।' },
      { title: 'कड़ी जाँच-पड़ताल', text: 'तैनाती से पहले विस्तृत पृष्ठभूमि जाँच, पुलिस सत्यापन और शारीरिक फ़िटनेस परीक्षण।' },
      { title: '24/7 त्वरित सहायता', text: 'चौबीसों घंटे कंट्रोल रूम से निगरानी, और क्विक रिस्पॉन्स टीम (QRT) हमेशा तैयार।' },
      { title: '100% अनुपालन', text: 'PSARA के तहत पूर्ण लाइसेंस प्राप्त, सभी वैधानिक अनुपालन (PF, ESI) के साथ परेशानी-मुक्त संचालन।' },
    ],
  },

  process: {
    eyebrow: 'कार्यप्रणाली',
    title: 'पहली कॉल से पूरी तैनाती तक',
    steps: [
      { title: 'निःशुल्क साइट मूल्यांकन', text: 'हम आपके परिसर का दौरा करते हैं, प्रवेश बिंदुओं को देखते हैं और जोखिमों को समझते हैं।' },
      { title: 'आपके लिए सुरक्षा योजना', text: 'आपको एक स्पष्ट योजना मिलती है: गार्डों की संख्या, शिफ़्ट, पोस्ट और ज़िम्मेदारियाँ।' },
      { title: 'तैनाती', text: 'जाँचे-परखे, प्रशिक्षित और वर्दीधारी गार्ड आपके परिसर की ज़िम्मेदारी सँभालते हैं।' },
      { title: 'निगरानी और सहायता', text: 'नियमित सुपरवाइज़र जाँच और 24/7 कंट्रोल रूम ऊँचे मानक बनाए रखते हैं।' },
    ],
  },

  about: {
    eyebrow: 'हमारे बारे में',
    statement:
      'सिविल इंडस्ट्रियल सिक्योरिटी सर्विसेज़ की स्थापना एक ही उद्देश्य से हुई: उत्तर प्रदेश में निजी सुरक्षा का स्तर ऊँचा उठाना।',
    body: [
      'सुरक्षा का कोई एक तय समाधान नहीं होता। चाहे व्यस्त मॉल में विनम्र भीड़ नियंत्रण चाहिए हो या दूर-दराज़ की फ़ैक्टरी में सख़्त प्रवेश नियम, हम हर तैनाती आपके जोखिम के अनुसार तैयार करते हैं।',
      'हमारे गार्ड सिर्फ़ निगरानी नहीं करते — वे प्रशिक्षित रिस्पॉन्डर हैं।',
    ],
    imageAlt: 'CISS के चार गार्डों की टीम',
    founderName: 'श्री एस.पी. सिंह रावत',
    founderRole: 'संस्थापक · पूर्व भारतीय नौसेना',
  },

  faq: {
    eyebrow: 'सामान्य प्रश्न',
    title: 'ग्राहक हमसे अक्सर पूछते हैं',
    items: [
      { q: 'क्या CISS लाइसेंस प्राप्त सुरक्षा एजेंसी है?', a: 'हाँ। सिविल इंडस्ट्रियल सिक्योरिटी सर्विसेज़ प्राइवेट सिक्योरिटी एजेंसीज़ (रेगुलेशन) एक्ट (PSARA) के तहत लाइसेंस प्राप्त है, और हम तैनात हर गार्ड के लिए PF और ESI सहित सभी वैधानिक अनुपालन सँभालते हैं।' },
      { q: 'आप किन जगहों पर सिक्योरिटी गार्ड उपलब्ध कराते हैं?', a: 'हमारा मुख्य कार्यालय किदवई नगर, कानपुर में है। हम कानपुर और उत्तर प्रदेश में फ़ैक्टरियों, दफ़्तरों, बैंकों, होटलों, स्कूलों, आवासीय सोसाइटियों और आयोजनों के लिए सिक्योरिटी गार्ड उपलब्ध कराते हैं।' },
      { q: 'आपके गार्डों की जाँच और प्रशिक्षण कैसे होता है?', a: 'तैनाती से पहले हर गार्ड की पृष्ठभूमि जाँच, पुलिस सत्यापन और शारीरिक फ़िटनेस परीक्षण होता है। हमारा नेतृत्व पूर्व-सैन्य है, इसलिए अनुशासन और प्रशिक्षण सैन्य मानकों पर आधारित हैं।' },
      { q: 'क्या आप सशस्त्र गार्ड, महिला गार्ड और बाउंसर देते हैं?', a: 'हाँ। निहत्थे गार्डों के साथ हम सशस्त्र गार्ड, विशेष रूप से प्रशिक्षित महिला सुरक्षा गार्ड, बाउंसर और वीआईपी सुरक्षा, कैश वैन सुरक्षा और पूर्व-सैनिक सुपरवाइज़र भी उपलब्ध कराते हैं।' },
      { q: 'कानपुर में सिक्योरिटी गार्ड का कोटेशन कैसे पाएँ?', a: 'हमें +91 84179 81064 पर कॉल या WhatsApp करें, या इसी पेज के फ़ॉर्म से अपनी आवश्यकता भेजें। हम निःशुल्क साइट मूल्यांकन से शुरुआत करते हैं और फिर गार्डों की संख्या, शिफ़्ट और पोस्ट के साथ एक अनुकूल योजना देते हैं।' },
      { q: 'क्या आप ज़रूरी आवश्यकताओं के लिए उपलब्ध हैं?', a: 'हाँ। हमारा कंट्रोल रूम 24/7 काम करता है, और ज़रूरी व कम समय की आवश्यकताओं के लिए क्विक रिस्पॉन्स टीम हमेशा तैयार रहती है।' },
    ],
  },

  cta: {
    title: 'जल्द सुरक्षा व्यवस्था चाहिए?',
    text: 'आज ही हमारी टीम से बात करें। ज़रूरी आवश्यकताओं के लिए हम 24/7 उपलब्ध हैं।',
    call: 'कॉल करें +91 84179 81064',
    quote: 'कोटेशन माँगें',
  },

  contact: {
    eyebrow: 'संपर्क',
    title: 'निःशुल्क मूल्यांकन का अनुरोध करें',
    intro: 'अपने परिसर के बारे में बताएँ — हम आपके लिए एक अनुकूल सुरक्षा योजना के साथ संपर्क करेंगे।',
    officeLabel: 'मुख्य कार्यालय',
    address: ['हरगोविंद निवास, 128/558, के-ब्लॉक,', 'किदवई नगर, कानपुर, उत्तर प्रदेश 208011'],
    phoneLabel: 'फ़ोन',
    emailLabel: 'ईमेल',
    hoursLabel: 'कार्यालय समय',
    hours: 'सोम – शनि, सुबह 9:00 – शाम 6:00',
    urgent: 'ज़रूरी आवश्यकताओं के लिए 24/7 उपलब्ध',
    directions: 'रास्ता देखें',
    mapTitle: 'Google Maps पर CISS मुख्य कार्यालय',
    form: {
      title: 'अपनी आवश्यकता भेजें',
      name: 'पूरा नाम या कंपनी का नाम',
      phone: 'फ़ोन नंबर',
      service: 'आवश्यक सेवा',
      servicePlaceholder: 'सेवा चुनें',
      other: 'अन्य / तय नहीं',
      message: 'अपनी आवश्यकता के बारे में बताएँ',
      submit: 'ईमेल से भेजें',
      submitWhatsapp: 'WhatsApp पर भेजें',
      note: 'आपकी जानकारी के साथ WhatsApp या आपका ईमेल ऐप खुलेगा।',
      greeting: 'नमस्ते CISS, मुझे सुरक्षा सेवा चाहिए।',
      success: 'आपका ईमेल ऐप आपकी पूछताछ के साथ खुल जाना चाहिए। अगर नहीं खुलता, तो हमें +91 84179 81064 पर कॉल करें।',
      successWhatsapp: 'WhatsApp आपकी पूछताछ के साथ खुल जाना चाहिए — बस भेजें दबाएँ। अगर नहीं खुलता, तो हमें +91 84179 81064 पर कॉल करें।',
      again: 'एक और पूछताछ भेजें',
      subject: 'वेबसाइट से सुरक्षा संबंधी पूछताछ',
    },
  },

  footer: {
    tagline: 'सुरक्षित कल के लिए पेशेवर सुरक्षा समाधान। लाइसेंस प्राप्त, प्रशिक्षित और भरोसेमंद।',
    navTitle: 'जानें',
    contactTitle: 'संपर्क',
    languageTitle: 'भाषा',
    company: 'सिविल इंडस्ट्रियल सिक्योरिटी सर्विसेज़, कानपुर',
    rights: 'सर्वाधिकार सुरक्षित।',
  },

  callNow: 'अभी कॉल करें',

  whatsapp: {
    label: 'WhatsApp पर बात करें',
    short: 'WhatsApp',
    message: 'नमस्ते CISS, मुझे सुरक्षा सेवाओं के बारे में जानकारी चाहिए।',
  },
};

export const dictionaries: Record<Lang, Dict> = { en, hi };
