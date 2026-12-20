export const stats = [
  { to: 18.53, decimals: 2, suffix: ' mm', label: 'Largest inhibition zone, formulation F3 with 7.5% extract. Strong category.' },
  { to: 7.5, decimals: 1, suffix: '%', label: 'Highest extract concentration tested, compared with 2.5% and 5%.' },
  { to: 9.05, decimals: 2, suffix: '', label: 'Lowest pH (F3). Every sample falls within the SNI 3532:2016 range of 8.0 to 11.0.' },
  { to: 76, decimals: 0, suffix: '%', label: 'Foam stability of F3. The SNI minimum is 60%.' },
]

export const compare = {
  synthetic: [
    'Active ingredients: triclosan, triclocarban, or chlorhexidine',
    'Long-term use risks irritation and contact dermatitis',
    'Can promote bacterial resistance',
    'Its wastewater can pollute waterways',
  ],
  avocado: [
    'Active ingredients come from seed extract, the part of the fruit people usually discard',
    'Flavonoids, tannins, and saponins act as natural antibacterials',
    'Made with cold process, with no prolonged external heating',
    'pH 9.05 to 9.42, meets SNI 3532:2016',
  ],
}

export const steps = [
  { title: 'Seed maceration', text: 'We soak avocado seed powder in 70% ethanol at room temperature, then evaporate the filtrate into a thick extract.', chips: ['500 g powder', '2,500 mL 70% ethanol', '2 × 24 hours'] },
  { title: 'Making the soap', text: 'Mix coconut oil and NaOH solution until trace. Add the extract, then mold and cure the soap.', chips: ['VCO and NaOH', '0 to 7.5% extract', '4-week cure'] },
  { title: 'Testing physical properties', text: 'We check color, scent, texture, pH, and foam stability, then compare the results with the standard for solid bath soap.', chips: ['Digital pH meter', 'Foam test', 'SNI 3532:2016'] },
  { title: 'Testing antibacterial activity', text: 'We place discs containing each sample on S. aureus cultures. After incubation, we measure the clear zone around each disc with calipers.', chips: ['S. aureus ATCC 25923', '37°C, 24 hours', '3 replicates'] },
]

// Research data: used by every chart.
export const results = [
  { id: 'K–', name: 'Distilled water', note: 'Negative control', zone: 0, sd: 0, category: 'None', reps: [0, 0, 0], tone: 'mute' },
  { id: 'F0', name: 'Soap base', note: 'No extract', zone: 6.13, sd: 0.10, category: 'Weak', reps: [6.10, 6.25, 6.05], tone: 'mute',
    phys: { aroma: 'Typical oil scent', ph: '9.42 ± 0.12', foam: '84.5 ± 1.2', texture: 'Solid, hard' } },
  { id: 'F1', name: '2.5% extract', note: 'Formulation 1', zone: 10.48, sd: 0.30, category: 'Moderate', reps: [10.45, 10.80, 10.20], tone: 'leaf',
    phys: { aroma: 'Typical extract scent', ph: '9.35 ± 0.08', foam: '81.2 ± 0.9', texture: 'Solid, slightly soft' } },
  { id: 'F2', name: '5.0% extract', note: 'Formulation 2', zone: 14.52, sd: 0.33, category: 'Strong', reps: [14.20, 14.85, 14.50], tone: 'leaf',
    phys: { aroma: 'Aromatic extract scent', ph: '9.18 ± 0.15', foam: '78.4 ± 1.1', texture: 'Solid' } },
  { id: 'F3', name: '7.5% extract', note: 'Formulation 3', zone: 18.53, sd: 0.32, category: 'Strong', reps: [18.30, 18.90, 18.40], tone: 'leaf',
    phys: { aroma: 'Strong extract scent', ph: '9.05 ± 0.10', foam: '76.0 ± 1.4', texture: 'Solid' } },
  { id: 'K+', name: 'Commercial soap', note: 'Positive control', zone: 21.80, sd: 0.30, category: 'Very strong', reps: [21.50, 22.10, 21.80], tone: 'ink' },
]

export const physical = [
  { id: 'F0', label: 'No extract', colorName: 'Cream white', color: '#EFE6CF', ph: 9.42, phSd: 0.12, foam: 84.5, foamSd: 1.2 },
  { id: 'F1', label: '2.5% extract', colorName: 'Light brown', color: '#C9A273', ph: 9.35, phSd: 0.08, foam: 81.2, foamSd: 0.9 },
  { id: 'F2', label: '5.0% extract', colorName: 'Brown', color: '#9A6A3F', ph: 9.18, phSd: 0.15, foam: 78.4, foamSd: 1.1 },
  { id: 'F3', label: '7.5% extract', colorName: 'Dark brown', color: '#5E3A22', ph: 9.05, phSd: 0.10, foam: 76.0, foamSd: 1.4 },
]

export const mechanisms = [
  { title: 'Flavonoid', text: 'Damages the bacterial plasma membrane, causing nucleotides and amino acids to leak out of the cell.' },
  { title: 'Tannin', text: 'Inactivates cell enzymes, denatures proteins, and disrupts adhesion molecules on the bacterial cell wall.' },
  { title: 'Saponin', text: 'Acts as a natural surfactant that lowers the surface tension of the lipid membrane, helping phenolic compounds enter the cell.' },
  { title: 'Why cold process?', text: 'This method needs no prolonged external heat. The heat from the NaOH and oil reaction is enough, so heat-sensitive secondary metabolites stay intact.' },
]

export const conclusions = [
  'Maceration with 70% ethanol extracted secondary metabolites from avocado seed waste.',
  'Cold-process soap with avocado seed extract meets SNI 3532:2016 quality standards: pH 9.05 to 9.42 and foam stability 76.0 to 84.5%.',
  'The extract inhibits S. aureus. F3 (7.5%) performs best with an 18.53 mm zone, rated strong.',
]

export const recommendations = [
  'Run shelf-life tests to track changes in color, scent, and pH.',
  'Test against Gram-negative bacteria such as Escherichia coli.',
  'Identify the active compounds with HPLC or GC-MS.',
]
