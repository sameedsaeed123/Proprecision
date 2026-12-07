import type { Article, NavGroup, NavLink } from './types'

export const summary = (a?: Article) => {
  const b = a?.blocks.find(x => x.type === 'p')
  return b && b.type === 'p' ? b.text.slice(0, 155) : undefined
}

export const contact = {
  phone: '+971 58 861 3994',
  tel: '+971588613994',
  email: 'info@slingshot.ae',
  hours: '09:00 am to 06:00 pm',
}

export const media = {
  heroVideo: '/media/hero.mp4',
  heroVideoMobile: '/media/hero-mobile.mp4',
  heroPoster: '/media/hero-poster.webp',
  families: '/media/families.webp',
  businesses: '/media/businesses.webp',
  professionals: '/media/professionals.webp',
  meeting: '/media/meeting.webp',
  family: '/media/family.webp',
  couple: '/media/couple.webp',
  airport: '/media/airport.webp',
  construction: '/media/construction.webp',
  flags: '/media/flags.webp',
  subway: '/media/subway.webp',
}

const recruitBase = '/domestic-and-overseas-recruitment/'

export const sectors: NavLink[] = [
  { label: 'Engineering Works', href: recruitBase + 'engineering-works', image: media.construction },
  { label: 'Facility Management', href: recruitBase + 'facility-management', image: media.businesses },
  { label: 'Civil & Construction', href: recruitBase + 'civil-and-construction', image: media.construction },
  { label: 'Oil & Gas', href: recruitBase + 'oil-and-gas', image: media.meeting },
  { label: 'Automobile', href: recruitBase + 'automobile', image: media.businesses },
  { label: 'Hospitality', href: recruitBase + 'hospitality', image: media.couple },
  { label: 'Health Care', href: recruitBase + 'health-care', image: media.professionals },
]

export const careers: NavLink[] = [
  { label: 'Domestic Jobs', href: '/domestic-jobs' },
  { label: 'International Jobs', href: '/international-jobs' },
]

export const menu: NavGroup[] = [
  { label: 'Recruitment', items: sectors },
  { label: 'Careers', items: [...careers, { label: 'Apply for a Job', href: '/apply-job' }] },
  { label: 'Contact', href: '/contact' },
]

export const reasons = [
  { title: 'Screened candidates', text: 'Every candidate is interviewed and checked against your job description before you see a CV, so you only meet people who fit the role.' },
  { title: 'Sector focus', text: 'We recruit for engineering works, facility management, civil and construction, oil and gas, automobile, hospitality and health care.' },
  { title: 'Clear process', text: 'From requirement to arrival, you know what happens next: shortlisting, interviews, offer, visa, medical and travel.' },
  { title: 'One point of contact', text: 'A dedicated recruiter handles your requirement end to end and keeps you updated at every step.' },
]

export const testimonials = [
  { name: 'HR Manager', role: 'Facility management company, Dubai', quote: 'We needed twenty technicians in a few weeks. Slingshot sent a screened shortlist, arranged the trade tests and kept us updated until every worker arrived on site.' },
  { name: 'Operations Director', role: 'Hospitality group, UAE', quote: 'Every candidate they put forward matched the brief. It saved our team weeks of interviews, and the people they placed are still with us.' },
  { name: 'Site Engineer', role: 'Placed in civil and construction', quote: 'They explained every step, from the interview to the visa and medical, and I always knew what came next. Within a month I started my new job.' },
]

export const steps = ['Share your requirement', 'Sourcing and shortlisting', 'Interviews and trade tests', 'Offer, visa and medical', 'Travel and arrival']

export const faqs = [
  { q: 'What kind of staff do you recruit?', a: 'Skilled, semi-skilled and professional staff for engineering works, facility management, civil and construction, oil and gas, automobile, hospitality and health care.' },
  { q: 'Do you recruit for the UAE and overseas?', a: 'Yes. We fill roles with employers in the UAE and overseas, and we place candidates from many countries into those roles.' },
  { q: 'How do I hire staff through Slingshot?', a: 'Send us your requirement with the role, number of people, salary and location. A recruiter will reply with the next steps and a timeline.' },
  { q: 'How do I apply for a job?', a: 'Browse the domestic and international jobs and press Apply now, or send your CV through the application form. Our team will contact you if your profile matches a role.' },
  { q: 'How do I get in touch?', a: `Call or WhatsApp +971 58 861 3994, email info@slingshot.ae or send us a message. We are available 09:00 am to 06:00 pm.` },
]
