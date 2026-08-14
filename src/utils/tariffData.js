// Transport Dalam Tugas - Cabang Madya Klas Pontianak
export const LOCATION_TARIFFS = [
  { id: 't1', name: 'Kediuk (Via Udara) - Ketapang', rate: 3000000 },
  { id: 't2', name: 'Kendawangan (Via Udara) - Ketapang', rate: 2500000 },
  { id: 't3', name: 'Sungai Pawan/Pelabuhan Ketapang (Via Udara)', rate: 2000000 },
  { id: 't4', name: 'Sintang hulu (Via Udara) - Sintang', rate: 2000000 },
  { id: 't5', name: 'Sintang hulu (Via Darat) - Pontianak', rate: 4000000 },
  { id: 't6', name: 'Teluk Melano (Via Udara) - Ketapang', rate: 2500000 },
  { id: 't7', name: 'Batu Ampar/Padang Tikar - Pontianak', rate: 3250000 },
  { id: 't8', name: 'Jungkat - Pontianak', rate: 1500000 },
  { id: 't9', name: 'Kijing - Pontianak', rate: 2500000 },
  { id: 't10', name: 'Kumpai - Pontianak', rate: 1500000 },
  { id: 't11', name: 'Meliau - Pontianak', rate: 3300000 },
  { id: 't12', name: 'Muara Jungkat - Pontianak', rate: 1750000 },
  { id: 't13', name: 'Muara Kubu - Pontianak', rate: 2500000 },
  { id: 't14', name: 'Ola Ola Pinang - Pontianak', rate: 2000000 },
  { id: 't15', name: 'Pala Datuk - Pontianak', rate: 2500000 },
  { id: 't16', name: 'Pulau Temajo - Pontianak', rate: 3000000 },
  { id: 't17', name: 'Rasau Jaya - Pontianak', rate: 1500000 },
  { id: 't18', name: 'Rimba Ramin - Pontianak', rate: 1500000 },
  { id: 't19', name: 'Sambas - Pontianak', rate: 4000000 },
  { id: 't20', name: 'Sanggau - Pontianak', rate: 4000000 },
  { id: 't21', name: 'Suka Lanting - Pontianak', rate: 2000000 },
  { id: 't22', name: 'Sungai Durian - Pontianak', rate: 1500000 },
  { id: 't23', name: 'Tayan - Pontianak', rate: 2700000 },
  { id: 't24', name: 'Jangkang - Pontianak', rate: 2000000 },
  { id: 't25', name: 'Teluk Batang - Pontianak', rate: 4000000 },
  { id: 't26', name: 'Singkawang - Pontianak', rate: 3000000 },
  { id: 't27', name: 'Sekadau - Pontianak', rate: 4000000 },
  { id: 't28', name: 'Labai - Pontianak', rate: 4000000 },
  { id: 't29', name: 'Kelampai (Via Udara) - Ketapang', rate: 3500000 },
  { id: 't30', name: 'Sungai Bulan - Pontianak', rate: 2000000 },
  { id: 't31', name: 'Speedboat (Wajok, Batu, Layang, Siantan, dll)', rate: 500000 },
  { id: 't32', name: 'Lokasi Lainnya (Manual)', rate: 0 }
];

export const calculateHonorFee = (baseRate = 0, isCito = false) => {
  const numericBase = Number(baseRate) || 0;
  const citoSurcharge = isCito ? Math.round(numericBase * 0.5) : 0;
  const totalHonor = numericBase + citoSurcharge;
  return {
    baseRate: numericBase,
    citoSurcharge,
    totalHonor
  };
};
