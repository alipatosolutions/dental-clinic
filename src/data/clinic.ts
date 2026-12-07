export const clinicInfo = {
  brandName: 'Western Dental Clinic',
  logoPlaceholder: 'YOUR LOGO',
  tagline: 'WESTERN DENTAL CLINIC',
  phoneDisplay: '+1 (310) 555-0194',
  phoneHref: 'tel:+13105550194',
  whatsappNumber: '13105550194',
  email: 'care@westerndentalclinic.com',
  addressLine1: '11420 Santa Monica Blvd, Suite 210',
  addressLine2: 'Los Angeles, CA 90025',
  fullAddress: '11420 Santa Monica Blvd, Suite 210, Los Angeles, CA 90025',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=11420+Santa+Monica+Blvd+Los+Angeles+CA+90025',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 6:30 PM' },
    { days: 'Saturday', time: '9:00 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Emergency Appointments Only' },
  ],
};

export const primaryServices = [
  {
    id: 'general',
    title: 'General Dentistry',
    shortDesc: 'Complete care for a healthy smile',
    fullDesc:
      'Preventive digital exams, ultrasonic hygiene, and gentle restorative dentistry tailored to lifelong oral wellness.',
    icon: 'tooth',
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    shortDesc: 'Permanent solutions for missing teeth',
    fullDesc:
      '3D-guided biocompatible titanium implants and custom ceramic restorations crafted for natural strength.',
    icon: 'implant',
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    shortDesc: 'Enhance your smile with confidence',
    fullDesc:
      'Ultra-thin porcelain veneers, clinical whitening, and bespoke digital smile architecture.',
    icon: 'cosmetic',
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    shortDesc: 'Straighten your smile beautifully',
    fullDesc:
      'Discreet clear aligners and precision bite alignment backed by digital 3D intraoral scanning.',
    icon: 'braces',
  },
];

export const additionalServices = [
  'Same-Day Emergency Dental Care',
  'Pediatric & Family Dentistry',
  '3D Panoramic & CBCT Diagnostics',
  'Periodontal & Gum Health Therapy',
];

export const galleryShowcase = [
  {
    title: 'Architectural Reception',
    caption: 'Calm, welcoming arrival designed like a private sanctuary.',
    image: '/images/gallery-lounge.jpg',
    alt: 'Minimalist warm wood and marble reception desk at Western Dental Clinic',
  },
  {
    title: 'Botanical Patient Lounge',
    caption: 'Sunlit lounge surrounded by natural greenery and quiet seating.',
    image: '/images/gallery-reception.jpg',
    alt: 'Serene modern patient waiting lounge with indoor plants and warm seating',
  },
  {
    title: 'Digital Treatment Suite',
    caption: 'Ergonomic dental chairs paired with low-radiation 3D imaging.',
    image: '/images/hero-clinic.jpg',
    alt: 'State-of-the-art Western Dental Clinic dental chair and operatory room',
  },
  {
    title: 'Natural Radiant Results',
    caption: 'Precision cosmetic artistry for confident, healthy smiles.',
    image: '/images/gallery-smile-2.jpg',
    alt: 'Close-up of a bright natural healthy smile after cosmetic dental care',
  },
];

export const dentists = [
  {
    name: 'Dr. Jonathan Vance, DDS',
    role: 'Lead Restorative & General Dentist',
    experience: '15+ Years Experience',
    education: 'UCLA School of Dentistry',
    bio: 'Specializes in gentle preventive care, full-mouth reconstruction, and minimally invasive biomimetic dentistry.',
    image: '/images/doctor-1.jpg',
  },
  {
    name: 'Dr. Elena Morales, DMD',
    role: 'Cosmetic & Orthodontic Specialist',
    experience: '12+ Years Experience',
    education: 'UCSF School of Dentistry',
    bio: 'Known for natural porcelain veneers, Invisalign® clear aligners, and harmonious bespoke smile design.',
    image: '/images/doctor-2.jpg',
  },
  {
    name: 'Dr. Marcus Sterling, DDS',
    role: 'Implantologist & Oral Surgeon',
    experience: '18+ Years Experience',
    education: 'USC Herman Ostrow Dentistry',
    bio: 'Board-certified specialist in 3D-guided dental implants, gentle extractions, and comfort sedation.',
    image: '/images/doctor-3.jpg',
  },
];

export const testimonials = [
  {
    name: 'Hannah Brooks',
    treatment: 'Porcelain Veneers & Whitening',
    quote:
      'From the serene lounge to the gentle chairside experience, Western Dental Clinic feels more like a boutique spa than a dental office. My smile looks completely natural.',
  },
  {
    name: 'David Chen',
    treatment: '3D-Guided Dental Implant',
    quote:
      'Dr. Sterling walked me through every scan on screen. Zero pain, transparent fees, and truly world-class Western clinical precision.',
  },
  {
    name: 'Rachel Alvarez',
    treatment: 'Clear Aligners & Family Care',
    quote:
      'Dr. Morales is wonderfully patient and thorough. Booking via WhatsApp and visiting their Santa Monica Blvd clinic is effortless.',
  },
];

export const clinicTechnologies = [
  {
    id: 'cbct',
    badge: '01 • 3D Diagnostics',
    title: 'Low-Radiation 3D CBCT Imaging',
    subtitle: 'Sub-millimeter clarity for safer, predictable care',
    description:
      'Our ultra-low-dose cone-beam CT scanner captures a complete three-dimensional map of your teeth, roots, and bone structure in under 14 seconds—eliminating guesswork for implants and restorative care.',
    highlights: [
      'Up to 80% less radiation than conventional hospital scans',
      'Instant chairside 3D review with your specialist',
      'Precision virtual implant placement before treatment begins',
    ],
    metricLabel: 'Scan Time',
    metricValue: '14 sec',
    image: '/images/patient-consultation.jpg',
    imageAlt: 'Western Dental Clinic specialist reviewing a 3D CBCT dental reconstruction scan',
  },
  {
    id: 'intraoral',
    badge: '02 • Impression-Free',
    title: 'Optical Intraoral 3D Scanning',
    subtitle: 'No messy putty trays—ever again',
    description:
      'We replace traditional dental molds with a sleek handheld optical wand that records 6,000 frames per second, crafting a micron-accurate digital twin of your smile for veneers, crowns, and clear aligners.',
    highlights: [
      'Completely comfortable, gag-free digital capture',
      'Live smile simulation preview on your very first visit',
      'Direct digital transfer to master ceramists in Los Angeles',
    ],
    metricLabel: 'Precision',
    metricValue: '20 µm',
    image: '/images/tech-scanner.jpg',
    imageAlt: 'Modern Western Dental Clinic digital operatory chair and ergonomic equipment',
  },
  {
    id: 'laser',
    badge: '03 • Gentle Comfort',
    title: 'Soft-Tissue Micro-Laser & Comfort Care',
    subtitle: 'Quiet, minimally invasive precision with faster healing',
    description:
      'From gentle gum contouring to periodontal therapy and whitening activation, our dental laser minimizes vibration, reduces the need for anesthesia, and accelerates natural recovery.',
    highlights: [
      'Whisper-quiet operation designed for anxious patients',
      'Warm blanket, noise-canceling audio & aromatherapy suite',
      'Optional oral or IV comfort sedation with board-certified care',
    ],
    metricLabel: 'Recovery',
    metricValue: '2× Faster',
    image: '/images/clinic-alt.jpg',
    imageAlt: 'Calm luxury dental treatment room designed for anxiety-free patient care',
  },
];

export const patientJourneySteps = [
  {
    step: '01',
    title: 'Private Sanctuary Arrival',
    duration: '15 Mins',
    description:
      'Unwind in our sunlit botanical lounge with herbal tea while our concierge handles insurance verification and digital onboarding effortlessly.',
  },
  {
    step: '02',
    title: '3D Digital Smile Blueprint',
    duration: '30 Mins',
    description:
      'Your doctor performs a gentle exam paired with optical 3D scanning, walking you through high-definition visuals and transparent options—never rushed.',
  },
  {
    step: '03',
    title: 'Unhurried Gentle Artistry',
    duration: 'Tailored',
    description:
      'Whether a routine ultrasonic cleaning, porcelain veneers, or guided implant placement, every visit prioritizes zero discomfort and biomimetic precision.',
  },
  {
    step: '04',
    title: 'Lifelong Smile Maintenance',
    duration: 'Ongoing',
    description:
      'Leave with a bespoke home-care ritual, direct WhatsApp access to our care team, and effortless biannual preventive visits.',
  },
];

export const smileCases = [
  {
    id: 'veneers',
    category: 'Cosmetic Artistry',
    title: 'Ultra-Thin Porcelain Veneers',
    duration: '2 Visits • 14 Days',
    doctor: 'Dr. Elena Morales, DMD',
    summary:
      'Eight hand-layered minimal-prep ceramic veneers engineered to harmonize with natural facial proportions, translucent enamel edges, and warm skin undertones.',
    details: [
      'Digital Smile Design trial preview before any tooth preparation',
      'Stain-resistant Swiss lithium disilicate porcelain',
      'Natural micro-texture that reflects light like real enamel',
    ],
    image: '/images/smile-veneers.jpg',
    imageAlt: 'Radiant natural healthy smile after bespoke porcelain veneers at Western Dental Clinic',
  },
  {
    id: 'aligners',
    category: 'Discreet Orthodontics',
    title: 'Invisalign® Architectural Alignment',
    duration: '7 Months • Remote Check-Ins',
    doctor: 'Dr. Elena Morales, DMD',
    summary:
      'Precision clear aligner therapy combined with subtle enamel contouring and clinical brightening to resolve crowding and widen the smile arc comfortably.',
    details: [
      'Virtually invisible trays custom-milled from 3D optical scans',
      'Balanced bite alignment to protect long-term enamel wear',
      'Complimentary custom retainers & clinical whitening upon completion',
    ],
    image: '/images/gallery-smile-2.jpg',
    imageAlt: 'Bright aligned natural smile following clear aligner orthodontic treatment',
  },
  {
    id: 'implants',
    category: 'Restorative Precision',
    title: '3D-Guided Ceramic Dental Implants',
    duration: 'Single-Day Guided Placement',
    doctor: 'Dr. Marcus Sterling, DDS',
    summary:
      'Computer-guided biocompatible implant placement paired with custom zirconia crowns that look, feel, and function identically to natural teeth.',
    details: [
      'Keyhole 3D-guided protocol for minimal swelling and rapid healing',
      'Custom shade-matched ceramic crown crafted by master lab artisans',
      'Lifetime structural support for confident chewing and speaking',
    ],
    image: '/images/patient-consultation.jpg',
    imageAlt: 'Dentist reviewing a 3D digital implant restoration plan with a relaxed patient',
  },
];

export const clinicFaqs = [
  {
    question: 'Do you accept dental insurance and PPO plans?',
    answer:
      'Yes. We accept and electronically file claims for most major PPO dental insurance plans—including Delta Dental, Cigna, MetLife, Aetna, Guardian, and BlueCross. Before any treatment, our concierge provides a clear, itemized breakdown of your exact benefits and out-of-pocket investment.',
  },
  {
    question: 'What happens during a New Patient Consultation?',
    answer:
      'Your 60-minute new patient visit includes a calm welcome in our botanical lounge, a comprehensive oral exam, low-radiation digital imaging, a 3D optical scan of your smile, and a gentle ultrasonic hygiene cleaning—followed by an unhurried one-on-one conversation with your doctor.',
  },
  {
    question: 'I feel anxious at the dentist. How do you make visits comfortable?',
    answer:
      'Every detail of Western Dental Clinic was built to eliminate clinical stress. We offer warm blankets, noise-canceling headphones, soothing botanical aromatherapy, topical numbing gels prior to gentle local anesthesia, and optional oral or IV sedation for complete relaxation.',
  },
  {
    question: 'Can I preview my porcelain veneers or Invisalign results before starting?',
    answer:
      'Absolutely. Using our 3D intraoral scanner and Digital Smile Design software, you can see a photorealistic preview—and even wear a temporary "trial smile" for veneers—so you feel 100% confident in the shape, shade, and symmetry before anything is finalized.',
  },
  {
    question: 'Do you offer same-day emergency dental appointments?',
    answer:
      'Yes. We reserve dedicated daily openings for urgent dental concerns such as toothaches, chipped restorations, or lost crowns. Call our concierge or message us directly on WhatsApp for priority same-day care.',
  },
  {
    question: 'Is parking available at your Santa Monica Blvd location?',
    answer:
      'Yes, complimentary validated patient parking is available directly beneath our building at 11420 Santa Monica Blvd, with direct elevator access to Suite 210.',
  },
];
