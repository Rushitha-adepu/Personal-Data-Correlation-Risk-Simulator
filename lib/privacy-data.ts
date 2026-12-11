export type Category =
  | 'identity'
  | 'contact'
  | 'location'
  | 'professional'
  | 'online'
  | 'financial'

export type Sensitivity = 'high' | 'medium' | 'low'

export type DocumentKind = 'pdf' | 'docx' | 'txt' | 'text'

export interface SourceDoc {
  id: string
  name: string
  kind: DocumentKind
  size: number
  origin: 'sample' | 'upload' | 'paste'
}

export interface DataItem {
  id: string
  label: string
  value: string
  generalized: string
  category: Category
  sensitivity: Sensitivity
  confidence: number
  sources: string[]
  x: number
  y: number
}

export interface Correlation {
  id: string
  source: string
  target: string
  weight: 1 | 2 | 3
  reason: string
}

export interface InferenceChain {
  id: string
  title: string
  severity: 'high' | 'medium'
  description: string
  nodes: string[]
}

export const PERSONA = {
  name: 'Jordan Avery',
  note: 'Synthetic persona. All values are fictional and generated for demonstration.',
}

export const CATEGORY_LABELS: Record<Category, string> = {
  identity: 'Identity',
  contact: 'Contact',
  location: 'Location & routine',
  professional: 'Professional',
  online: 'Online presence',
  financial: 'Financial',
}

export const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[]

export const SAMPLE_DOCUMENTS: SourceDoc[] = [
  { id: 'd1', name: 'resume_jordan_avery.pdf', kind: 'pdf', size: 248_320, origin: 'sample' },
  { id: 'd2', name: 'event_registration_form.docx', kind: 'docx', size: 61_440, origin: 'sample' },
  { id: 'd3', name: 'social_profile_bio.txt', kind: 'txt', size: 3_210, origin: 'sample' },
  { id: 'd4', name: 'Pasted text — expense note', kind: 'text', size: 912, origin: 'sample' },
]

export const SAMPLE_PASTE_TEXT = `Hi team — submitting my DataSummit 2026 travel expenses (EMP-••4471).
Paid with my Cascade Federal card ending 8821. Back Thursday, so Biscuit
is staying with the sitter in Riverside. Reach me on +1 (555) 013-••72.`

export const DATA_ITEMS: DataItem[] = [
  { id: 'n1', label: 'Full name', value: 'Jordan M. Avery', generalized: 'J. Avery', category: 'identity', sensitivity: 'medium', confidence: 0.99, sources: ['d1', 'd2'], x: 500, y: 300 },
  { id: 'n2', label: 'Date of birth', value: '14 Mar 1994', generalized: '1990s', category: 'identity', sensitivity: 'high', confidence: 0.92, sources: ['d2'], x: 420, y: 175 },
  { id: 'n3', label: 'Employee ID', value: 'EMP-••4471', generalized: 'Employee (ID hidden)', category: 'identity', sensitivity: 'medium', confidence: 0.88, sources: ['d2', 'd4'], x: 640, y: 440 },
  { id: 'n4', label: 'Personal email', value: 'j.avery94@example.com', generalized: 'Contact form only', category: 'contact', sensitivity: 'high', confidence: 0.97, sources: ['d1'], x: 315, y: 285 },
  { id: 'n5', label: 'Mobile number', value: '+1 (555) 013-••72', generalized: 'Portland area code', category: 'contact', sensitivity: 'high', confidence: 0.95, sources: ['d1', 'd4'], x: 575, y: 160 },
  { id: 'n6', label: 'Neighborhood', value: 'Riverside District, Portland', generalized: 'Pacific Northwest', category: 'location', sensitivity: 'medium', confidence: 0.81, sources: ['d1', 'd3', 'd4'], x: 375, y: 500 },
  { id: 'n7', label: 'Gym check-ins', value: 'Ironline Fitness · Mon/Wed 6:30am', generalized: 'Exercises regularly', category: 'location', sensitivity: 'medium', confidence: 0.76, sources: ['d3'], x: 200, y: 545 },
  { id: 'n8', label: "Child's school", value: 'Maple Grove Elementary', generalized: 'Parent', category: 'location', sensitivity: 'high', confidence: 0.84, sources: ['d3'], x: 520, y: 575 },
  { id: 'n9', label: 'Employer', value: 'Northwind Analytics', generalized: 'Analytics industry', category: 'professional', sensitivity: 'low', confidence: 0.98, sources: ['d1', 'd2'], x: 715, y: 325 },
  { id: 'n10', label: 'Job title', value: 'Senior Data Engineer', generalized: 'Engineer', category: 'professional', sensitivity: 'low', confidence: 0.96, sources: ['d1'], x: 860, y: 420 },
  { id: 'n11', label: 'Conference attendance', value: 'DataSummit 2026 · Booth B-14', generalized: 'Attends industry events', category: 'professional', sensitivity: 'low', confidence: 0.9, sources: ['d2', 'd4'], x: 775, y: 560 },
  { id: 'n12', label: 'Username', value: '@javery_codes', generalized: 'Unique handle per site', category: 'online', sensitivity: 'medium', confidence: 0.87, sources: ['d3'], x: 175, y: 190 },
  { id: 'n13', label: 'Pet name', value: 'Biscuit (beagle)', generalized: 'Dog owner', category: 'online', sensitivity: 'medium', confidence: 0.79, sources: ['d3', 'd4'], x: 300, y: 85 },
  { id: 'n14', label: 'Alma mater', value: 'Oregon State · Class of 2016', generalized: 'University graduate', category: 'online', sensitivity: 'low', confidence: 0.93, sources: ['d1'], x: 225, y: 385 },
  { id: 'n15', label: 'Bank', value: 'Cascade Federal Credit Union', generalized: 'Local credit union', category: 'financial', sensitivity: 'high', confidence: 0.83, sources: ['d4'], x: 735, y: 140 },
  { id: 'n16', label: 'Card fragment', value: 'Card ending •••• 8821', generalized: 'Card on file', category: 'financial', sensitivity: 'high', confidence: 0.86, sources: ['d4'], x: 870, y: 245 },
]

export const CORRELATIONS: Correlation[] = [
  { id: 'e1', source: 'n1', target: 'n2', weight: 3, reason: 'Name plus date of birth satisfies most identity-verification prompts.' },
  { id: 'e2', source: 'n1', target: 'n4', weight: 2, reason: 'Email local-part mirrors the full name.' },
  { id: 'e3', source: 'n4', target: 'n2', weight: 2, reason: "Birth year '94' is embedded in the email address." },
  { id: 'e4', source: 'n1', target: 'n5', weight: 2, reason: 'Phone number listed alongside name on the résumé.' },
  { id: 'e5', source: 'n5', target: 'n15', weight: 3, reason: 'Mobile number is a common bank account-recovery factor.' },
  { id: 'e6', source: 'n15', target: 'n16', weight: 3, reason: 'Bank name plus card fragment narrows the target account.' },
  { id: 'e7', source: 'n13', target: 'n15', weight: 3, reason: 'Pet name is a frequent security-question answer.' },
  { id: 'e8', source: 'n12', target: 'n4', weight: 2, reason: 'Username reuse links the email to public accounts.' },
  { id: 'e9', source: 'n12', target: 'n13', weight: 1, reason: 'Pet appears repeatedly in posts from this handle.' },
  { id: 'e10', source: 'n6', target: 'n7', weight: 2, reason: 'Gym is within walking distance of the neighborhood.' },
  { id: 'e11', source: 'n7', target: 'n8', weight: 3, reason: 'Gym schedule plus school drop-off reveals a daily movement pattern.' },
  { id: 'e12', source: 'n6', target: 'n8', weight: 3, reason: 'School catchment narrows the home location to a few blocks.' },
  { id: 'e13', source: 'n1', target: 'n9', weight: 1, reason: 'Employer confirmed on résumé and registration form.' },
  { id: 'e14', source: 'n9', target: 'n10', weight: 1, reason: 'Title and employer form a searchable professional profile.' },
  { id: 'e15', source: 'n10', target: 'n11', weight: 1, reason: 'Speaker listing matches title and employer.' },
  { id: 'e16', source: 'n11', target: 'n6', weight: 2, reason: 'Event dates indicate when the home is likely unoccupied.' },
  { id: 'e17', source: 'n3', target: 'n9', weight: 2, reason: 'Employee ID format is specific to this employer.' },
  { id: 'e18', source: 'n3', target: 'n16', weight: 2, reason: 'Expense note links employee ID to a payment card.' },
  { id: 'e19', source: 'n1', target: 'n14', weight: 1, reason: 'Alumni directory lists the same name.' },
  { id: 'e20', source: 'n14', target: 'n2', weight: 1, reason: 'Graduation year corroborates the birth year.' },
  { id: 'e21', source: 'n12', target: 'n10', weight: 1, reason: 'Developer handle references the job title.' },
]

export const INFERENCE_CHAINS: InferenceChain[] = [
  {
    id: 'c1',
    title: 'Account takeover via recovery questions',
    severity: 'high',
    description: 'Name, birth date, pet name and phone together can answer typical bank recovery flows.',
    nodes: ['n1', 'n2', 'n13', 'n5', 'n15'],
  },
  {
    id: 'c2',
    title: 'Physical routine profiling',
    severity: 'high',
    description: 'Neighborhood, gym schedule, school and travel dates expose when and where the person is.',
    nodes: ['n6', 'n7', 'n8', 'n11'],
  },
  {
    id: 'c3',
    title: 'Targeted spear-phishing',
    severity: 'medium',
    description: 'Employer, title and event attendance enable a convincing work-themed lure to the personal inbox.',
    nodes: ['n1', 'n4', 'n9', 'n10', 'n11'],
  },
  {
    id: 'c4',
    title: 'Cross-platform identity linking',
    severity: 'medium',
    description: 'A reused handle ties the email and alumni record to every public account.',
    nodes: ['n12', 'n4', 'n14'],
  },
]

export const ITEM_BY_ID = Object.fromEntries(DATA_ITEMS.map((item) => [item.id, item])) as Record<
  string,
  DataItem
>
