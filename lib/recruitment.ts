export const industries = ['ACCOUNTING - FINANCE', 'ADVERTISING', 'AGRICULTURE', 'AIRLINE - AVIATION', 'ARCHITECTURE - BUILDING', 'ART - PHOTOGRAPHY - JOURNALISM', 'AUTOMOTIVE - MOTOR VEHICLES - PARTS', 'BANKING - FINANCIAL SERVICES', 'BIOTECHNOLOGY', 'BROADCASTING - RADIO - TV', 'BUILDING MATERIALS', 'CHEMICAL', 'COMPUTER HARDWARE', 'COMPUTER SOFTWARE', 'CONSTRUCTION', 'CONSULTING', 'CONSUMER PRODUCTS', 'CREDIT - LOAN - COLLECTIONS', 'DEFENSE - AEROSPACE', 'EDUCATION - TEACHING - ADMINISTRATION', 'ELECTRONICS', 'EMPLOYMENT - RECRUITING - STAFFING', 'ENERGY - UTILITIES', 'ENGINEERING', 'ENTERTAINMENT', 'ENVIRONMENTAL', 'EXERCISE - FITNESS', 'FACILITIES MANAGEMENT', 'FASHION - APPAREL - TEXTILE', 'FOOD', 'GOVERNMENT - CIVIL SERVICE', 'HEALTHCARE - HEALTH SERVICES', 'HOMEBUILDING', 'HOSPITALITY', 'HOTEL - RESORT', 'HVAC', 'IMPORT - EXPORT', 'INDUSTRIAL', 'INFORMATION TECHNOLOGY', 'INSURANCE', 'INTERNET - ECOMMERCE', 'LANDSCAPING', 'LAW ENFORCEMENT', 'LEGAL', 'LOGISTICS - WAREHOUSING', 'MANUFACTURING', 'MARINE - SHIPPING', 'MEDICAL EQUIPMENT', 'MERCHANDISING', 'MILITARY', 'MINING', 'NOT FOR PROFIT - CHARITABLE', 'OFFICE SUPPLIES - EQUIPMENT', 'OIL & GAS - PETROLEUM - DRILLING', 'PACKAGING', 'PHARMACEUTICAL', 'POWER GENERATION', 'PRINTING - PUBLISHING', 'PUBLIC RELATIONS', 'REAL ESTATE - PROPERTY MANAGEMENT', 'RECREATION', 'RESTAURANT', 'RETAIL', 'SALES - MARKETING', 'SECURITIES', 'SECURITY', 'SEMICONDUCTOR', 'SOCIAL SERVICES', 'STEEL - ALUMINIUM', 'TELECOMMUNICATIONS', 'TRAINING', 'TRANSPORTATION', 'TRAVEL - TOURISM', 'OTHER']

export const countries = 'Afghanistan|Albania|Algeria|Andorra|Angola|Antigua and Barbuda|Argentina|Armenia|Australia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bhutan|Bolivia|Bosnia and Herzegovina|Botswana|Brazil|Brunei|Bulgaria|Burkina Faso|Burundi|Cambodia|Cameroon|Canada|Cape Verde|Central African Republic|Chad|Chile|China|Colombia|Comoros|Congo|Costa Rica|Croatia|Cuba|Cyprus|Czech Republic|Democratic Republic of the Congo|Denmark|Djibouti|Dominica|Dominican Republic|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|Ethiopia|Fiji|Finland|France|Gabon|Gambia|Georgia|Germany|Ghana|Greece|Grenada|Guatemala|Guinea|Guinea-Bissau|Guyana|Haiti|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|Israel|Italy|Ivory Coast|Jamaica|Japan|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|Lesotho|Liberia|Libya|Liechtenstein|Lithuania|Luxembourg|Madagascar|Malawi|Malaysia|Maldives|Mali|Malta|Marshall Islands|Mauritania|Mauritius|Mexico|Micronesia|Moldova|Monaco|Mongolia|Montenegro|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|New Zealand|Nicaragua|Niger|Nigeria|North Korea|North Macedonia|Norway|Oman|Pakistan|Palau|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Poland|Portugal|Qatar|Romania|Russia|Rwanda|Saint Kitts and Nevis|Saint Lucia|Saint Vincent and the Grenadines|Samoa|San Marino|Sao Tome and Principe|Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Slovakia|Slovenia|Solomon Islands|Somalia|South Africa|South Korea|South Sudan|Spain|Sri Lanka|Sudan|Suriname|Sweden|Switzerland|Syria|Taiwan|Tajikistan|Tanzania|Thailand|Timor-Leste|Togo|Tonga|Trinidad and Tobago|Tunisia|Turkey|Turkmenistan|Tuvalu|Uganda|Ukraine|United Arab Emirates|United Kingdom|United States|Uruguay|Uzbekistan|Vanuatu|Vatican City|Venezuela|Vietnam|Yemen|Zambia|Zimbabwe'.split('|')

export const emirates = ['Abu Dhabi', 'Ajman', 'Dubai', 'Fujairah', 'Ras Al Khaimah', 'Sharjah', 'Umm Al Quwain']
export const workModels = ['On-site', 'Hybrid', 'Remote']
export const experience = ['Fresher (less than 1 year)', '1 - 2 years', '3 - 5 years', '6 - 10 years', 'More than 10 years']
export const availability = ['Immediately', 'Within 2 weeks', 'Within 1 month', 'Within 2 months', '3 months or more']
export const jobTypes = ['Domestic (UAE)', 'International (overseas)', 'Either']

export const cvTypes = ['.pdf', '.doc', '.docx']
export const cvMaxBytes = 4 * 1024 * 1024

export const applicationFields = ['name', 'email', 'phone', 'nationality', 'country', 'state', 'city', 'zip', 'position', 'industry', 'workModel', 'experience', 'availability', 'jobType', 'salary', 'passport', 'message', 'consent'] as const
export type Application = Record<(typeof applicationFields)[number] | 'cv', string>

const oneOf = (list: string[], v: string) => list.includes(v)

export function validateApplication(a: Application) {
  const e: Partial<Application> = {}
  if (a.name.trim().length < 2) e.name = 'Enter your full name as it appears on your passport.'
  if (!/^\S+@\S+\.\S+$/.test(a.email.trim())) e.email = 'Enter a valid email address, for example name@example.com.'
  if (!/^\+?[\d\s()-]{7,20}$/.test(a.phone.trim())) e.phone = 'Enter your mobile number with country code, for example +971 50 123 4567.'
  if (!oneOf(countries, a.nationality)) e.nationality = 'Choose your nationality.'
  if (!oneOf(countries, a.country)) e.country = 'Choose the country you live in now.'
  if (a.country === 'United Arab Emirates' ? !oneOf(emirates, a.state) : a.state.trim().length > 80) e.state = a.country === 'United Arab Emirates' ? 'Choose your emirate.' : 'Keep the state or province under 80 characters.'
  if (a.city.trim().length < 2) e.city = 'Enter the city you live in now.'
  if (a.zip.trim().length > 12) e.zip = 'Enter a postal code of up to 12 characters.'
  if (a.position.trim().length < 2) e.position = 'Enter the job title you are applying for.'
  if (!oneOf(industries, a.industry)) e.industry = 'Choose the industry of the job.'
  if (!oneOf(workModels, a.workModel)) e.workModel = 'Choose a work model.'
  if (!oneOf(experience, a.experience)) e.experience = 'Choose your total years of experience.'
  if (!oneOf(availability, a.availability)) e.availability = 'Choose when you can start.'
  if (!oneOf(jobTypes, a.jobType)) e.jobType = 'Choose where you want to work.'
  if (a.salary.trim().length > 40) e.salary = 'Keep the expected salary under 40 characters.'
  if (!oneOf(['Yes', 'No'], a.passport)) e.passport = 'Tell us if you hold a valid passport.'
  if (a.message.length > 2000) e.message = 'Keep your note under 2000 characters.'
  if (a.consent !== 'yes') e.consent = 'Tick the box so our team can use your details for this application.'
  if (!a.cv) e.cv = 'Attach your CV as a PDF or Word file.'
  return e
}
