export const stats = [
  { to: 18.53, decimals: 2, suffix: ' mm', label: 'Zona hambat terbesar, formulasi F3 dengan ekstrak 7,5%. Kategori kuat.' },
  { to: 7.5, decimals: 1, suffix: '%', label: 'Kadar ekstrak tertinggi yang diuji, dibandingkan dengan 2,5% dan 5%.' },
  { to: 9.05, decimals: 2, suffix: '', label: 'pH terendah (F3). Semua sampel masuk rentang SNI 3532:2016, yaitu 8,0 sampai 11,0.' },
  { to: 76, decimals: 0, suffix: '%', label: 'Stabilitas busa F3. Batas minimum SNI adalah 60%.' },
]

export const compare = {
  synthetic: [
    'Bahan aktif: triklosan, triklokarban, atau klorheksidin',
    'Pemakaian jangka panjang berisiko iritasi dan dermatitis kontak',
    'Dapat mendorong resistensi bakteri',
    'Limbahnya dapat mencemari perairan',
  ],
  avocado: [
    'Bahan aktif dari ekstrak biji, bagian buah yang biasanya dibuang',
    'Flavonoid, tanin, dan saponin sebagai antibakteri alami',
    'Dibuat dengan cold process, tanpa pemanasan lama dari luar',
    'pH 9,05 sampai 9,42, memenuhi SNI 3532:2016',
  ],
}

export const steps = [
  { title: 'Maserasi biji', text: 'Serbuk biji alpukat direndam dalam etanol 70% pada suhu ruang. Hasil saringan diuapkan sampai menjadi ekstrak kental.', chips: ['500 g serbuk', '2.500 mL etanol 70%', '2 × 24 jam'] },
  { title: 'Membuat sabun', text: 'Minyak kelapa dan larutan NaOH dicampur sampai mengental (trace). Ekstrak ditambahkan, lalu sabun dicetak dan dikuring.', chips: ['VCO dan NaOH', 'Ekstrak 0 sampai 7,5%', 'Kuring 4 minggu'] },
  { title: 'Menguji sifat fisik', text: 'Warna, aroma, tekstur, pH, dan stabilitas busa diperiksa, lalu dibandingkan dengan standar sabun mandi padat.', chips: ['pH meter digital', 'Uji busa', 'SNI 3532:2016'] },
  { title: 'Menguji daya hambat', text: 'Cakram berisi sampel diletakkan pada biakan S. aureus. Setelah inkubasi, zona bening di sekeliling cakram diukur dengan jangka sorong.', chips: ['S. aureus ATCC 25923', '37°C, 24 jam', '3 ulangan'] },
]

// Data penelitian: dipakai untuk semua grafik.
export const results = [
  { id: 'K–', name: 'Aquades', note: 'Kontrol negatif', zone: 0, sd: 0, category: 'Tidak ada', reps: [0, 0, 0], tone: 'mute' },
  { id: 'F0', name: 'Basis sabun', note: 'Tanpa ekstrak', zone: 6.13, sd: 0.10, category: 'Lemah', reps: [6.10, 6.25, 6.05], tone: 'mute',
    phys: { aroma: 'Khas minyak', ph: '9,42 ± 0,12', foam: '84,5 ± 1,2', texture: 'Padat, keras' } },
  { id: 'F1', name: 'Ekstrak 2,5%', note: 'Formulasi 1', zone: 10.48, sd: 0.30, category: 'Sedang', reps: [10.45, 10.80, 10.20], tone: 'leaf',
    phys: { aroma: 'Khas ekstrak', ph: '9,35 ± 0,08', foam: '81,2 ± 0,9', texture: 'Padat, agak lunak' } },
  { id: 'F2', name: 'Ekstrak 5,0%', note: 'Formulasi 2', zone: 14.52, sd: 0.33, category: 'Kuat', reps: [14.20, 14.85, 14.50], tone: 'leaf',
    phys: { aroma: 'Aromatik ekstrak', ph: '9,18 ± 0,15', foam: '78,4 ± 1,1', texture: 'Padat' } },
  { id: 'F3', name: 'Ekstrak 7,5%', note: 'Formulasi 3', zone: 18.53, sd: 0.32, category: 'Kuat', reps: [18.30, 18.90, 18.40], tone: 'leaf',
    phys: { aroma: 'Khas ekstrak pekat', ph: '9,05 ± 0,10', foam: '76,0 ± 1,4', texture: 'Padat' } },
  { id: 'K+', name: 'Sabun komersial', note: 'Kontrol positif', zone: 21.80, sd: 0.30, category: 'Sangat kuat', reps: [21.50, 22.10, 21.80], tone: 'ink' },
]

export const physical = [
  { id: 'F0', label: 'Tanpa ekstrak', colorName: 'Putih krem', color: '#EFE6CF', ph: 9.42, phSd: 0.12, foam: 84.5, foamSd: 1.2 },
  { id: 'F1', label: 'Ekstrak 2,5%', colorName: 'Cokelat muda', color: '#C9A273', ph: 9.35, phSd: 0.08, foam: 81.2, foamSd: 0.9 },
  { id: 'F2', label: 'Ekstrak 5,0%', colorName: 'Cokelat', color: '#9A6A3F', ph: 9.18, phSd: 0.15, foam: 78.4, foamSd: 1.1 },
  { id: 'F3', label: 'Ekstrak 7,5%', colorName: 'Cokelat tua', color: '#5E3A22', ph: 9.05, phSd: 0.10, foam: 76.0, foamSd: 1.4 },
]

export const mechanisms = [
  { title: 'Flavonoid', text: 'Merusak keutuhan membran sitoplasma bakteri sehingga nukleotida dan asam amino bocor keluar dari sel.' },
  { title: 'Tanin', text: 'Menonaktifkan enzim sel, mendenaturasi protein, dan mengganggu molekul adhesin pada dinding sel bakteri.' },
  { title: 'Saponin', text: 'Bekerja sebagai surfaktan alami yang menurunkan tegangan permukaan membran lipid, sehingga senyawa fenolik lebih mudah masuk ke dalam sel.' },
  { title: 'Mengapa cold process?', text: 'Metode ini tidak memerlukan pemanasan lama dari luar. Panas dari reaksi NaOH dengan minyak sudah cukup, sehingga metabolit sekunder yang peka panas lebih terjaga.' },
]

export const conclusions = [
  'Maserasi dengan etanol 70% berhasil menarik metabolit sekunder dari limbah biji alpukat.',
  'Sabun cold process berekstrak biji alpukat memenuhi syarat mutu SNI 3532:2016: pH 9,05 sampai 9,42 dan stabilitas busa 76,0 sampai 84,5%.',
  'Ekstrak menghambat S. aureus. F3 (7,5%) terbaik dengan zona 18,53 mm, kategori kuat.',
]

export const recommendations = [
  'Uji masa simpan untuk melihat perubahan warna, aroma, dan pH.',
  'Uji pada bakteri Gram-negatif seperti Escherichia coli.',
  'Identifikasi senyawa dengan HPLC atau GC-MS.',
]
