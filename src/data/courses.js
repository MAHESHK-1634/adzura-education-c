export const STREAMS = [
  'Engineering',
  'Medical and Nursing',
  'Paramedical and Pharmacy',
  'Agriculture',
  'Arts and Science',
  'MBA and Management',
  'Polytechnic',
  'Law',
  'Architecture and Design',
];

export const STREAM_TO_BOOKING_COURSE = {
  Engineering: 'Engineering',
  'Medical and Nursing': 'Medical',
  'Paramedical and Pharmacy': 'Paramedical & Pharmacy',
  Agriculture: 'Agriculture',
  'Arts and Science': 'Arts and Science',
  'MBA and Management': 'Management',
  Polytechnic: 'Polytechnic',
  Law: 'Law',
  'Architecture and Design': 'Architecture & Design',
};

export const BOOKING_COURSE_OPTIONS = [
  'Engineering',
  'Medical',
  'Nursing',
  'Paramedical & Pharmacy',
  'Agriculture',
  'Arts and Science',
  'Management',
  'Polytechnic',
  'Law',
  'Architecture & Design',
  'Other',
];

export const STATES = ['Tamil Nadu', 'Karnataka', 'Puducherry'];

export const COURSES = [
  {
    id: 'engineering',
    name: 'Engineering & Technology',
    stream: 'Engineering',
    degrees: ['B.E.', 'B.Tech.'],
    duration: '4 Years',
    summary:
      'Undergraduate technical degrees spanning Computer Science, Electronics, Mechanical, Civil, AI & Data Science, and Information Technology.',
    keySubjects: 'Mathematics, Physics, Chemistry (Class 12)',
  },
  {
    id: 'medical-nursing',
    name: 'Medical & Nursing',
    stream: 'Medical and Nursing',
    degrees: ['MBBS', 'B.Sc. Nursing', 'BDS'],
    duration: '4 – 5.5 Years',
    summary:
      'Clinical medical and nursing pathways built around hospital practice, patient care, and health sciences.',
    keySubjects: 'Biology, Physics, Chemistry (Class 12)',
  },
  {
    id: 'paramedical-pharmacy',
    name: 'Paramedical & Pharmacy',
    stream: 'Paramedical and Pharmacy',
    degrees: ['B.Pharm', 'BPT', 'B.Sc. Allied Health', 'BOT'],
    duration: '3 – 4.5 Years',
    summary:
      'Allied health, physiotherapy, medical laboratory, radiology, and pharmaceutical science programmes.',
    keySubjects: 'Biology / Botany & Zoology, Physics, Chemistry',
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Allied Sciences',
    stream: 'Agriculture',
    degrees: ['B.Sc. (Hons.) Agriculture', 'B.Tech. Agricultural Engg', 'Horticulture'],
    duration: '4 Years',
    summary:
      'Agricultural sciences, crop production, agribusiness, food processing, forestry, and farm technology degrees.',
    keySubjects: 'Bio-Maths or Botany, Zoology, Physics, Chemistry',
  },
  {
    id: 'arts-science',
    name: 'Arts, Science & Commerce',
    stream: 'Arts and Science',
    degrees: ['B.Sc.', 'B.Com.', 'B.A.', 'BCA', 'BBA'],
    duration: '3 Years',
    summary:
      'Versatile undergraduate programmes in pure sciences, computer applications, commerce, economics, and humanities.',
    keySubjects: 'Stream-specific Class 12 Subjects',
  },
  {
    id: 'mba-management',
    name: 'Management & Business Studies',
    stream: 'MBA and Management',
    degrees: ['BBA', 'MBA', 'PGDM'],
    duration: '2 – 3 Years',
    summary:
      'Business administration programmes covering finance, marketing, human resources, operations, and entrepreneurship.',
    keySubjects: 'Any Class 12 / Undergraduate Stream',
  },
  {
    id: 'polytechnic',
    name: 'Polytechnic & Diploma',
    stream: 'Polytechnic',
    degrees: ['Diploma in Engineering'],
    duration: '3 Years',
    summary:
      'Practice-oriented technical diplomas building applied skills in mechanical, electrical, civil, and computer systems.',
    keySubjects: 'Class 10 / Class 12 Foundation',
  },
  {
    id: 'law',
    name: 'Legal Studies & Integrated Law',
    stream: 'Law',
    degrees: ['B.A. LL.B.', 'B.B.A. LL.B.', 'B.Com. LL.B.', 'LL.B.'],
    duration: '3 – 5 Years',
    summary:
      'Integrated and graduate legal education preparing students for advocacy, corporate law, and public policy.',
    keySubjects: 'All Class 12 Subjects (Aggregate %)',
  },
  {
    id: 'architecture-design',
    name: 'Architecture & Design',
    stream: 'Architecture and Design',
    degrees: ['B.Arch.', 'B.Des.', 'M.Arch.'],
    duration: '4 – 5 Years',
    summary:
      'Architectural design, spatial planning, interior architecture, and creative industrial design degree pathways.',
    keySubjects: 'Mathematics / Qualifying Entrance Guidelines',
  },
];
