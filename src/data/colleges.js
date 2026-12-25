import { MEDIA_ASSETS } from '../config/media';

/**
 * Demonstration College Dataset
 * IMPORTANT: All entries below are sample/demonstration listings created solely
 * to demonstrate search, filtering, cutoff matching, and detail UI flows.
 * They do not represent officially verified or approved partner institutions.
 */

export const DEMO_COLLEGES = [
  {
    id: 'demo-chennai-institute-tech',
    slug: 'demo-chennai-institute-of-technology',
    name: 'Sample Institute of Engineering & Computing (Demo)',
    shortCode: 'DEMO-ENG-01',
    isDemo: true,
    stream: 'Engineering',
    state: 'Tamil Nadu',
    district: 'Chennai',
    location: 'Chennai, Tamil Nadu',
    institutionType: 'Demonstration Private Engineering Profile',
    image: MEDIA_ASSETS.colleges.engineeringCampus,
    courses: [
      'B.E. Computer Science and Engineering',
      'B.Tech. Artificial Intelligence & Data Science',
      'B.E. Electronics and Communication Engineering',
      'B.E. Mechanical Engineering',
    ],
    sampleCutoffRange: { min: 175, max: 196 },
    overview:
      'Illustrative engineering institution listing used to demonstrate course comparison, campus overview, and cutoff matching features in the Adzura web interface.',
    highlights: [
      'Structured undergraduate engineering labs (demonstration info)',
      'Academic project mentoring and seminar halls',
      'Library and student accommodation overview available upon enquiry',
    ],
    admissionNotes:
      'For illustrative display only. Verify current counselling codes, seat availability, and official notifications before applying.',
  },
  {
    id: 'demo-coimbatore-tech-campus',
    slug: 'demo-coimbatore-engineering-college',
    name: 'Kongu Valley Engineering College (Demo)',
    shortCode: 'DEMO-ENG-02',
    isDemo: true,
    stream: 'Engineering',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    location: 'Coimbatore, Tamil Nadu',
    institutionType: 'Demonstration Engineering Institution',
    image: MEDIA_ASSETS.heroCampus,
    courses: [
      'B.E. Electrical and Electronics Engineering',
      'B.Tech. Information Technology',
      'B.E. Civil Engineering',
      'B.E. Computer Science and Engineering',
    ],
    sampleCutoffRange: { min: 162, max: 188 },
    overview:
      'Sample Coimbatore-region engineering campus profile demonstrating multi-branch undergraduate options and district filtering.',
    highlights: [
      'Core and computing engineering departments (sample profile)',
      'Industry-oriented workshop and studio blocks',
      'Transparent fee breakdown guidance via counsellor',
    ],
    admissionNotes:
      'Demonstration record only. Please consult Adzura Educational Service and official counselling portals for confirmed details.',
  },
  {
    id: 'demo-madurai-nursing-sciences',
    slug: 'demo-madurai-college-of-nursing',
    name: 'SouthCare Institute of Nursing & Allied Health (Demo)',
    shortCode: 'DEMO-MED-01',
    isDemo: true,
    stream: 'Medical and Nursing',
    state: 'Tamil Nadu',
    district: 'Madurai',
    location: 'Madurai, Tamil Nadu',
    institutionType: 'Demonstration Nursing & Allied Health Profile',
    image: MEDIA_ASSETS.colleges.medicalCampus,
    courses: [
      'B.Sc. Nursing',
      'B.P.T. Physiotherapy',
      'B.Sc. Medical Laboratory Technology',
    ],
    sampleCutoffRange: null,
    overview:
      'Sample healthcare and nursing education profile showcasing Biology-stream pathways for Class 12 students.',
    highlights: [
      'Simulation labs and clinical rotation overview (demo entry)',
      'Focused nursing and allied health curriculum',
      'Document checklist guidance for healthcare admissions',
    ],
    admissionNotes:
      'Demonstration entry only. Healthcare admissions are governed by current statutory and state counselling guidelines.',
  },
  {
    id: 'demo-bengaluru-tech-university',
    slug: 'demo-bengaluru-school-of-technology',
    name: 'Deccan Metropolitan Engineering Academy (Demo)',
    shortCode: 'DEMO-ENG-03',
    isDemo: true,
    stream: 'Engineering',
    state: 'Karnataka',
    district: 'Bengaluru',
    location: 'Bengaluru, Karnataka',
    institutionType: 'Demonstration Engineering Profile',
    image: MEDIA_ASSETS.studyLibrary,
    courses: [
      'B.E. Computer Science and Engineering',
      'B.E. Information Science and Engineering',
      'B.E. Robotics and Automation',
    ],
    sampleCutoffRange: { min: 158, max: 192 },
    overview:
      'Demonstration Karnataka engineering profile allowing students to compare interstate engineering opportunities alongside Tamil Nadu options.',
    highlights: [
      'Computing and automation specialisations (sample entry)',
      'Campus visit planning support for outstation families',
      'Structured fee and hostel comparison notes',
    ],
    admissionNotes:
      'Sample demonstration profile. Confirm interstate admission norms and entrance requirements officially.',
  },
  {
    id: 'demo-trichy-arts-science',
    slug: 'demo-trichy-arts-and-science-college',
    name: 'Cauvery Heritage Arts & Science College (Demo)',
    shortCode: 'DEMO-ASC-01',
    isDemo: true,
    stream: 'Arts and Science',
    state: 'Tamil Nadu',
    district: 'Tiruchirappalli',
    location: 'Tiruchirappalli, Tamil Nadu',
    institutionType: 'Demonstration Arts & Science Profile',
    image: MEDIA_ASSETS.colleges.artsScienceCampus,
    courses: [
      'B.Sc. Computer Science',
      'B.Com. Professional Accounting',
      'B.B.A. Business Administration',
      'B.A. English Literature',
    ],
    sampleCutoffRange: null,
    overview:
      'Illustrative Arts, Science, and Commerce institution profile demonstrating 3-year undergraduate stream options.',
    highlights: [
      'Balanced science, commerce, and humanities departments (demo)',
      'Academic library and seminar resources',
      'Guidance on scholarship documentation',
    ],
    admissionNotes:
      'Sample demonstration data only; not an official institutional directory listing.',
  },
  {
    id: 'demo-puducherry-medical-allied',
    slug: 'demo-puducherry-health-sciences-institute',
    name: 'Coastal Institute of Allied Health & Nursing (Demo)',
    shortCode: 'DEMO-MED-02',
    isDemo: true,
    stream: 'Medical and Nursing',
    state: 'Puducherry',
    district: 'Puducherry',
    location: 'Puducherry, Puducherry',
    institutionType: 'Demonstration Health Sciences Profile',
    image: MEDIA_ASSETS.colleges.medicalCampus,
    courses: [
      'B.Sc. Nursing',
      'B.Sc. Operation Theatre & Anaesthesia Technology',
      'B.Pharm. Pharmacy',
    ],
    sampleCutoffRange: null,
    overview:
      'Illustrative Puducherry institution profile highlighting nursing and allied health education options.',
    highlights: [
      'Dedicated clinical training overview (sample data)',
      'Support for comparing Puducherry and Tamil Nadu courses',
      'Clear fee and hostel query support',
    ],
    admissionNotes:
      'Demonstration listing only. Confirm current admission rules through official authorities.',
  },
  {
    id: 'demo-bengaluru-management-school',
    slug: 'demo-bengaluru-institute-of-management',
    name: 'Southern Crest School of Management (Demo)',
    shortCode: 'DEMO-MBA-01',
    isDemo: true,
    stream: 'MBA and Management',
    state: 'Karnataka',
    district: 'Bengaluru',
    location: 'Bengaluru, Karnataka',
    institutionType: 'Demonstration Management Profile',
    image: MEDIA_ASSETS.colleges.managementCampus,
    courses: [
      'MBA Finance & Analytics',
      'MBA Marketing & Strategy',
      'BBA Global Business',
    ],
    sampleCutoffRange: null,
    overview:
      'Sample management studies listing demonstrating undergraduate BBA and postgraduate MBA discovery.',
    highlights: [
      'Case-study focused business curriculum (demo)',
      'Specialisations in analytics, finance, and marketing',
      'Personalised counselling on eligibility and entrance scores',
    ],
    admissionNotes:
      'Demonstration profile for UI preview only.',
  },
  {
    id: 'demo-salem-polytechnic-college',
    slug: 'demo-salem-polytechnic-institute',
    name: 'Shevaroy Polytechnic & Technical Institute (Demo)',
    shortCode: 'DEMO-PLY-01',
    isDemo: true,
    stream: 'Polytechnic',
    state: 'Tamil Nadu',
    district: 'Salem',
    location: 'Salem, Tamil Nadu',
    institutionType: 'Demonstration Polytechnic Profile',
    image: MEDIA_ASSETS.colleges.polytechnicCampus,
    courses: [
      'Diploma in Mechanical Engineering',
      'Diploma in Electrical and Electronics Engineering',
      'Diploma in Computer Engineering',
    ],
    sampleCutoffRange: null,
    overview:
      'Sample diploma and polytechnic institution profile for students seeking skill-based technical education or lateral pathways.',
    highlights: [
      'Hands-on workshop and technical training focus (demo)',
      'Guidance on Class 10 / Class 12 diploma entry options',
      'Clear explanation of lateral engineering progression',
    ],
    admissionNotes:
      'Sample entry only. Verify current polytechnic admission schedules officially.',
  },
  {
    id: 'demo-puducherry-school-of-law',
    slug: 'demo-puducherry-school-of-law',
    name: 'Coromandel School of Legal Studies (Demo)',
    shortCode: 'DEMO-LAW-01',
    isDemo: true,
    stream: 'Law',
    state: 'Puducherry',
    district: 'Puducherry',
    location: 'Puducherry, Puducherry',
    institutionType: 'Demonstration Law Profile',
    image: MEDIA_ASSETS.colleges.lawCampus,
    courses: ['B.A. LL.B. (5-Year Integrated)', 'B.B.A. LL.B. (5-Year Integrated)', 'LL.B. (3-Year)'],
    sampleCutoffRange: null,
    overview:
      'Illustrative law school profile showcasing integrated 5-year and 3-year legal degree options after Class 12.',
    highlights: [
      'Moot court and legal research library overview (demo)',
      'Guidance on integrated vs. 3-year law pathways',
      'Application timeline and document checklist support',
    ],
    admissionNotes:
      'Demonstration record only. Verify current Bar Council and university norms officially.',
  },
  {
    id: 'demo-salem-engineering-institute',
    slug: 'demo-salem-institute-of-engineering',
    name: 'Central Highlands College of Engineering (Demo)',
    shortCode: 'DEMO-ENG-04',
    isDemo: true,
    stream: 'Engineering',
    state: 'Tamil Nadu',
    district: 'Salem',
    location: 'Salem, Tamil Nadu',
    institutionType: 'Demonstration Engineering Profile',
    image: MEDIA_ASSETS.studyLibrary,
    courses: [
      'B.E. Computer Science and Engineering',
      'B.E. Electronics and Communication Engineering',
      'B.E. Biomedical Engineering',
      'B.Tech. Information Technology',
    ],
    sampleCutoffRange: { min: 145, max: 178 },
    overview:
      'Sample regional engineering institution demonstrating accessible options across core and emerging branches.',
    highlights: [
      'Dedicated engineering and biomedical labs (sample profile)',
      'Hostel, transport, and fee transparency support',
      'Cutoff-aligned branch comparison with counsellor',
    ],
    admissionNotes:
      'Demonstration listing only. Confirm current admission details via official channels.',
  },
];
