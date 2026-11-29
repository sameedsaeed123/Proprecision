import type { Article, NavGroup, NavLink } from './types'

export const summary = (a?: Article) => {
  const b = a?.blocks.find(x => x.type === 'p')
  return b && b.type === 'p' ? b.text.slice(0, 155) : undefined
}

export const contact = {
  phone: '+971 04 576 0814',
  tel: '+971045760814',
  email: 'info@proprecisionconsultancy.com',
  address: 'Office No: 3, 3rd Floor, Liberty Building, Al Garhoud, Dubai, UAE',
  po: 'P.O. Box: 88458',
  hours: '09:00 am to 06:00 pm',
}

const W = 'https://cdn.prod.website-files.com/'
export const media = {
  heroVideo: 'https://videos.pexels.com/video-files/30512228/13072292_1280_720_30fps.mp4',
  heroPoster: 'https://images.pexels.com/videos/30512228/pexels-photo-30512228.jpeg?auto=compress&cs=tinysrgb&w=1600',
  families: W + '689e09427059afed9bd7b4a5/68d31d80e4ddecf1d90b241a_e68b1daf0ee9bbb7a3738566f02ab315_families.avif',
  businesses: W + '689e09427059afed9bd7b4a5/68d31db401ce0fe5d517ac98_businesses-p-1600.avif',
  professionals: W + '689e09427059afed9bd7b4a5/68d31ddaf137d50574eb26b1_855d765b120dad3953b385906034771b_professionals.avif',
  meeting: W + '689e09427059afed9bd7b4a5/68d1ebde4a1ebbe8e11397c4_home-business-p-1600.avif',
  family: W + '689e09427059afed9bd7b4a5/68d1ed5f0f4ecf1ac7cfb451_home-individuals-p-1600.avif',
  couple: W + '68a3050860dd863f875cffa9/690e76dcdb4d2d1d127d32fa_68dac4d9ff626686b39d1771_kateryna-hliznitsova-4nPxYvWubBg-unsplash.jpeg',
  airport: W + '68a3050860dd863f875cffa9/690e75ff82dd2467f36ae251_68dae2a9667b36a9f83f6d70_virgyl-sowah-2WbUyZtqrKA-unsplash.jpeg',
  construction: W + '68a3050860dd863f875cffa9/690e76dae994fccdc788a063_68db09a47e61cb8ae390f391_thisisengineering-CUA-_IGpXXo-unsplash.jpeg',
  flags: W + '68a3050860dd863f875cffa9/690e760353f90e383a9dc8cf_68db06e29a5187fdec66a3c9_bodega--UVGK2HtouY-unsplash_edit.jpeg',
  subway: W + '68a3050860dd863f875cffa9/690e76de189ae235fc6a5f6e_68db1ad73d00084a9f50c7bb_eduard-delputte-Qm1HEHK_Jks-unsplash.jpeg',
  topo: W + '689e09427059afed9bd7b4a5/6afed857b76d5eaba952dfef_boundles-topo-background.jpg',
}

const visaBase = '/visa-and-immigration-services/'
const recruitBase = '/domestic-and-overseas-recruitment/'

export const visas: NavLink[] = [
  { label: 'US', href: visaBase + 'us', image: media.flags },
  { label: 'UK', href: visaBase + 'uk', image: media.subway },
  { label: 'Canada', href: visaBase + 'canada', image: media.airport },
  { label: 'Australia', href: visaBase + 'australia', image: media.family },
  { label: 'New Zealand', href: visaBase + 'new-zealand', image: media.families },
  { label: 'Europe', href: visaBase + 'europe', image: media.couple },
]

export const sectors: NavLink[] = [
  { label: 'Engineering Works', href: recruitBase + 'engineering-works', image: media.construction },
  { label: 'Facility Management', href: recruitBase + 'facility-management', image: media.businesses },
  { label: 'Civil & Construction', href: recruitBase + 'civil-and-construction', image: media.construction },
  { label: 'Oil & Gas', href: recruitBase + 'oil-and-gas', image: media.meeting },
  { label: 'Automobile', href: recruitBase + 'automobile', image: media.businesses },
  { label: 'Hospitality', href: recruitBase + 'hospitality', image: media.couple },
  { label: 'Health Care', href: recruitBase + 'health-care', image: media.professionals },
]

export const programs: NavLink[] = [
  { label: 'Investment Programs', href: '/investment-programs', image: media.meeting },
  { label: 'English Training Program', href: '/english-training-program', image: media.subway },
]

export const careers: NavLink[] = [
  { label: 'Domestic Jobs', href: '/domestic-jobs' },
  { label: 'International Jobs', href: '/international-jobs' },
]

export const menu: NavGroup[] = [
  { label: 'Visa & Immigration', items: visas },
  { label: 'Recruitment', items: sectors },
  { label: 'Programs', items: programs },
  { label: 'Careers', items: careers },
  { label: 'Contact', href: '/contact' },
]

export const canadaPrograms = ['Atlantic Immigration Program', 'Canada Express Entry', 'Provincial Nominee Program', 'Rural and Northern Immigration Pilot']

export const canadaPathways = ['Express Entry', 'Provincial Nominee Programs', 'Federal Programs – AIP', 'Federal Programs – RNRP', 'Federal Skilled Worker Program', 'Federal Skilled Trades Program', 'Quebec immigration programs']

export const reasons = [
  { title: 'Long standing', text: 'We stepped in 25 years ago and are still touching people across countries with dreams of studying or migrating abroad. A strong group of veterans backs our team to boost your visa success.' },
  { title: 'Success stories', text: 'Our expert team of immigration and study abroad counsellors is the backbone of making 1000s of successful visas.' },
  { title: 'Professional service', text: 'We offer personalized consultations by assisting in choosing the right program for the right person. Transparency and legitimacy are our brand identity now and forever.' },
  { title: 'We are registered', text: 'Legitimacy begins with being registered. ProPrecision Consultancy is a certified organization eligible to provide services for immigration and overseas education.' },
]

export const testimonials = [
  { name: 'Oliver Spaltn', role: 'CEO at D.B.A Pvt. Ltd', quote: "Their team's expertise and commitment to quality helped us improve efficiency across the board." },
  { name: 'Ronald Richards', role: 'Finance Manager', quote: "We've seen measurable improvements in productivity and couldn't be happier with the results." },
  { name: 'Brooklyn Simmons', role: 'Special Advisor', quote: 'Their maintenance services are thorough, and their products are built to last, improve efficiency across board.' },
]

export const tools = [
  { title: 'PNP Finder', text: 'PNP finder helps you find the Provincial Nominee Program status of all the provinces and territories in Canada which are presently active.', icon: 'map' },
  { title: 'Canada CRS Calculator', text: 'CRS Calculator helps you calculate the Comprehensive Ranking System (CRS) score with the help of our immigration experts.', icon: 'calc' },
  { title: 'Australia PR Calculator', text: 'Australia PR Calculator can help you find your possibilities of obtaining a PR with the help of our immigration experts.', icon: 'globe' },
] as const

export const news = [
  { title: 'The Human Rights and Democracy Programme', tag: 'Immigration news', image: media.airport },
  { title: 'Project Concepts Or Related Queries Should Be', tag: 'Updates', image: media.flags },
  { title: 'Customers Applying for a Priority Visas (PVs)', tag: 'Visa news', image: media.subway },
]

export const faqs = [
  { q: 'When was ProPrecision Consultancy founded?', a: 'ProPrecision Consultancy was established by a group of immigration lawyers in 1998, and has been providing hassle-free immigration and overseas education services from Dubai ever since.' },
  { q: 'Which countries can you help me move to?', a: 'We handle visa and immigration services for the US, the UK, Canada, Australia, New Zealand and Europe, and overseas education for Canada, Australia, the UK, Germany, New Zealand and the USA.' },
  { q: 'Are you a registered consultancy?', a: 'Yes. ProPrecision Consultancy is a certified organization eligible to provide services for immigration and overseas education. Transparency and legitimacy are our brand identity.' },
  { q: 'Do you recruit staff for employers?', a: 'Yes. Our domestic and overseas recruitment team supplies skilled manpower for engineering works, facility management, civil and construction, oil and gas, automobile, hospitality and health care.' },
  { q: 'How do I get started?', a: `Get a free assessment. Call ${'+971 04 576 0814'}, email info@proprecisionconsultancy.com or send us a message, and an advisor will guide you to the right program. Our office is open 09:00 am to 06:00 pm.` },
]

export const stats = [
  { value: '25+', label: 'Years of experience' },
  { value: '1000s', label: 'Successful visas' },
  { value: '6', label: 'Destinations' },
  { value: '7', label: 'Recruitment sectors' },
]
