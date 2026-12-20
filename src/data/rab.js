export const kpis = [
  { label: 'Production cost (HPP)', value: 'Rp17,322' },
  { label: 'Selling price per bar', value: 'Rp22,500' },
  { label: 'Net profit per month', value: 'Rp207,120' },
  { label: 'Break-even', value: '17 bars / month' },
]

export const rabIntro = 'The estimate uses the actual formulation per bar (50 mL VCO, 10 g NaOH, 21 mL distilled water, and 6 mL avocado seed extract at 7.5% concentration) and the unit prices supplied by the team. The extract is costed at Rp0 because the seeds are waste and the school laboratory supplied the solvent and equipment. Packaging is costed at Rp0 because the bars use reused waste material. The prototype batch makes 3 bars.'

export const prototypeRows = [
  { item: 'Virgin coconut oil', qty: '150 mL', unit: 'Rp130,000 / L', cost: 'Rp19,500' },
  { item: 'NaOH', qty: '30 g', unit: 'Rp30,000 / kg', cost: 'Rp900' },
  { item: 'Distilled water', qty: '63 mL', unit: 'Rp16,500 / L', cost: 'Rp1,040' },
  { item: 'Avocado seed extract', qty: '18 mL', unit: 'Rp0', cost: 'Rp0' },
  { item: 'Packaging (reused waste)', qty: '3 pcs', unit: 'Rp0', cost: 'Rp0' },
  { item: 'Materials per batch', cost: 'Rp21,440', sub: true },
  { item: 'Utilities and labor (assumed)', qty: '3 bars', unit: 'Rp6,500 / bar', cost: 'Rp19,500' },
  { item: 'Variable cost per batch', cost: 'Rp40,940', total: true },
]

export const perBarRows = [
  { item: 'Materials (VCO 6,500, NaOH 300, water 347)', cost: 'Rp7,147' },
  { item: 'Packaging', cost: 'Rp0' },
  { item: 'Utilities and labor', cost: 'Rp6,500' },
  { item: 'Variable cost', cost: 'Rp13,647', sub: true },
  { item: 'Fixed cost (Rp147,000 / 40 bars)', cost: 'Rp3,675' },
  { item: 'Production cost (HPP)', cost: 'Rp17,322', sub: true },
  { item: 'Profit (30% markup, before rounding)', cost: 'Rp5,197' },
  { item: 'Selling price (rounded)', cost: 'Rp22,500', total: true },
]

export const fixedRows = [
  { item: 'Equipment depreciation (molds, blender, scale, pH meter, grinder, glassware, PPE)', cost: 'Rp47,000' },
  { item: 'Workspace and utilities share', cost: 'Rp50,000' },
  { item: 'Label design and promotion', cost: 'Rp50,000' },
  { item: 'Total', cost: 'Rp147,000', total: true },
]

export const costBreakdown = [
  { label: 'VCO', value: 6500, pct: 38, color: '#1F4D2E', display: 'Rp6,500' },
  { label: 'NaOH', value: 300, pct: 2, color: '#7FA06B', display: 'Rp300' },
  { label: 'Distilled water', value: 347, pct: 2, color: '#B7D19B', display: 'Rp347' },
  { label: 'Utilities & labor', value: 6500, pct: 38, color: '#CFE66B', display: 'Rp6,500' },
  { label: 'Fixed cost', value: 3675, pct: 21, color: '#5B6E5F', display: 'Rp3,675' },
]

export const priceBridge = [
  { label: 'Materials', labelLines: ['Materials'], value: 7147, start: 0, valueLabel: '7,147', tone: '#1F4D2E' },
  { label: 'Utilities', labelLines: ['Utilities', '& labor'], value: 6500, start: 7147, valueLabel: '6,500', tone: '#4E7D57' },
  { label: 'Fixed', labelLines: ['Fixed'], value: 3675, start: 13647, valueLabel: '3,675', tone: '#8FB37A' },
  { label: 'Profit', labelLines: ['Profit', '(30%)'], value: 5179, start: 17322, valueLabel: '5,179', tone: '#CFE66B' },
  { label: 'Selling price', labelLines: ['Selling', 'price'], value: 22500, start: 0, valueLabel: '22,500', tone: '#18261C' },
]

export const monthlyProjection = [
  { label: 'Revenue', labelLines: ['Revenue'], value: 900000, display: '900,000', tone: '#1F4D2E' },
  { label: 'Variable cost', labelLines: ['Variable', 'cost'], value: 545880, display: '545,880', tone: '#CFE66B' },
  { label: 'Fixed cost', labelLines: ['Fixed', 'cost'], value: 147000, display: '147,000', tone: '#9DB09B' },
  { label: 'Net profit', labelLines: ['Net', 'profit'], value: 207120, display: '207,120', tone: '#18261C' },
]

export const priceByVolume = [
  { bars: '15', price: 30500, display: '30,500', tone: '#D4B24A' },
  { bars: '25', price: 25500, display: '25,500', tone: '#8FB37A' },
  { bars: '40', price: 22500, display: '22,500', tone: '#1F4D2E' },
  { bars: '60', price: 21000, display: '21,000', tone: '#18261C' },
]

export const summaryText = 'Materials make up Rp7,147 of the Rp17,322 production cost, and VCO alone accounts for 38%. Production volume has the strongest effect on price: the same bar sells for about Rp30,500 at 15 bars per month and about Rp22,500 at 40 bars per month.'

export const urgency = [
  {
    title: 'Skin infection burden',
    text: 'Staphylococcus aureus lives on healthy skin without harm. When the skin breaks or immunity drops, it causes boils, acne, folliculitis, and wound infections. Daily hygiene products therefore need to control this organism.',
  },
  {
    title: 'Resistance pressure',
    text: 'A study in Gabon reported S. aureus in 68% of cases and MRSA in 7%. A study in Karnataka reported 75.5% and 17.9%. These figures cannot stand in for Indonesia, which shows that local products and local data are both needed (Gouleu et al., 2024; Thilagavathy & Chavan, 2020).',
  },
  {
    title: 'Limits of synthetic antiseptics',
    text: 'Current antiseptic soaps rely on triclosan, triclocarban, or chlorhexidine. Long-term use of these compounds can irritate skin, cause contact dermatitis, contribute to bacterial resistance, and damage aquatic ecosystems through household wastewater.',
  },
  {
    title: 'Unused waste with active compounds',
    text: "Avocado seeds make up 13 to 18% of the fruit's weight, and households discard them. The seeds contain flavonoids, tannins, saponins, and alkaloids, which damage bacterial membranes and proteins (Djuichou et al., 2020; Cowan, 1999). A soap made from this waste gives consumers an antibacterial option and gives the seeds a use.",
  },
  {
    title: 'Supporting evidence',
    text: 'All three formulations met the SNI 3532:2016 limits for pH (9.05 to 9.42) and foam stability (76.0 to 84.5%). The 7.5% soap produced an 18.53 mm inhibition zone, about 85% of the 21.80 mm produced by the commercial soap.',
  },
]

export const basisRows = [
  { input: 'Quantities per bar, unit prices of VCO, NaOH, water', source: 'Supplied by the team' },
  { input: 'Extract Rp0, packaging Rp0', source: 'Team decision (waste utilization, school laboratory)' },
  { input: 'Utilities and labor Rp6,500 per bar (Rp25,000/hour, 2 hours per 8 bars)', source: 'Assumption, replace with actual data' },
  { input: 'Fixed cost Rp147,000 per month', source: 'Assumption, replace with actual data' },
  { input: 'Production of 40 bars per month', source: 'Assumption, replace with actual data' },
  { input: 'Profit markup of 30%', source: 'Pricing choice' },
]

export const basisNote = 'Prices and the assumed items are estimates. Replace them with receipts and measured data before submission.'
