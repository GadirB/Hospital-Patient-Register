import { Patient, Examination, LabResult, Prescription, DashboardStats, ChartData } from '@/types'

export const samplePatients: Patient[] = [
  {
    id: '1',
    fileNumber: 'HST-2024-001',
    firstName: 'Ahmet',
    lastName: 'Yılmaz',
    tcNumber: '12345678901',
    birthDate: '1985-03-15',
    gender: 'Erkek',
    phone: '0532 123 45 67',
    email: 'ahmet.yilmaz@email.com',
    address: 'Atatürk Mah. Cumhuriyet Cad. No:15 Kadıköy/İstanbul',
    bloodType: 'A+',
    status: 'Active',
    emergencyContact: 'Fatma Yılmaz',
    emergencyPhone: '0533 987 65 43',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
    allergies: [
      { id: '1', name: 'Penisilin', allergen: 'Penisilin', severity: 'High', description: 'Anafilaktik reaksiyon' }
    ],
    chronicDiseases: ['Hipertansiyon', 'Diyabet Tip 2'],
    surgeries: [
      {
        id: '1',
        name: 'Apendektomi',
        date: '2020-05-10',
        hospital: 'Acıbadem Hastanesi',
        doctor: 'Dr. Mehmet Yılmaz',
        notes: 'Komplikasyonsuz'
      }
    ],
    vitalSigns: {
      bloodPressure: { systolic: 140, diastolic: 90 },
      heartRate: 78,
      temperature: 36.5,
      oxygenSaturation: 98,
      weight: 75,
      height: 175,
      bmi: 24.5,
      recordedAt: '2024-01-20'
    }
  },
  {
    id: '2',
    fileNumber: 'HST-2024-002',
    firstName: 'Ayşe',
    lastName: 'Demir',
    tcNumber: '98765432109',
    birthDate: '1990-07-22',
    gender: 'Kadın',
    phone: '0541 234 56 78',
    email: 'ayse.demir@email.com',
    address: 'Bahçelievler Mah. İstiklal Cad. No:42 Beylikdüzü/İstanbul',
    bloodType: 'O-',
    status: 'Active',
    emergencyContact: 'Mehmet Demir',
    emergencyPhone: '0542 876 54 32',
    createdAt: '2024-01-16',
    updatedAt: '2024-01-21',
    allergies: [
      { id: 'A001', name: 'Aspirin Alerjisi', allergen: 'Aspirin', severity: 'Medium', description: 'Mide rahatsızlığı' }
    ],
    chronicDiseases: ['Astım', 'Kalp Yetmezliği'],
    surgeries: [
      {
        id: '3',
        name: 'Bypass Ameliyatı',
        date: '2022-03-15',
        hospital: 'Memorial Hastanesi',
        doctor: 'Dr. Kemal Özkan',
        notes: 'Başarılı operasyon'
      }
    ],
    vitalSigns: {
      bloodPressure: { systolic: 160, diastolic: 100 },
      heartRate: 95,
      temperature: 37.2,
      oxygenSaturation: 94,
      weight: 85,
      height: 180,
      bmi: 26.2,
      recordedAt: '2024-01-22'
    }
  },
  {
    id: '3',
    fileNumber: 'HST-2024-003',
    firstName: 'Mehmet',
    lastName: 'Kaya',
    tcNumber: '11223344556',
    birthDate: '1978-11-08',
    gender: 'Erkek',
    phone: '0555 345 67 89',
    email: 'mehmet.kaya@email.com',
    address: 'Çamlıca Mah. Barış Cad. No:28 Üsküdar/İstanbul',
    bloodType: 'B+',
    status: 'Critical',
    emergencyContact: 'Zeynep Kaya',
    emergencyPhone: '0556 123 45 67',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-22',
    allergies: [
      { id: '3', name: 'Aspirin', allergen: 'Aspirin', severity: 'Medium', description: 'Mide rahatsızlığı' }
    ],
    chronicDiseases: ['Astım', 'Kalp Yetmezliği'],
    surgeries: [
      {
        id: '3',
        name: 'Bypass Ameliyatı',
        date: '2022-03-15',
        hospital: 'Memorial Hastanesi',
        doctor: 'Dr. Kemal Özkan',
        notes: 'Başarılı operasyon'
      }
    ],
    vitalSigns: {
      bloodPressure: { systolic: 160, diastolic: 100 },
      heartRate: 95,
      temperature: 37.2,
      oxygenSaturation: 94,
      weight: 85,
      height: 180,
      bmi: 26.2,
      recordedAt: '2024-01-22'
    }
  },
  {
    id: '4',
    fileNumber: 'HST-2024-004',
    firstName: 'Fatma',
    lastName: 'Özkan',
    tcNumber: '55667788990',
    birthDate: '1995-02-14',
    gender: 'Kadın',
    phone: '0533 456 78 90',
    email: 'fatma.ozkan@email.com',
    address: 'Merkez Mah. Atatürk Bulvarı No:67 Šişli/İstanbul',
    bloodType: 'AB+',
    status: 'Active',
    emergencyContact: 'Ali Özkan',
    emergencyPhone: '0534 567 89 01',
    createdAt: '2024-01-18',
    updatedAt: '2024-01-23',
    allergies: [
      { id: '4', name: 'Fındık', allergen: 'Fındık', severity: 'High', description: 'Nefes darlığı' }
    ],
    chronicDiseases: [],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 110, diastolic: 70 },
      heartRate: 68,
      temperature: 36.4,
      oxygenSaturation: 99,
      weight: 55,
      height: 160,
      bmi: 21.5,
      recordedAt: '2024-01-23'
    }
  },
  {
    id: '5',
    fileNumber: 'HST-2024-005',
    firstName: 'Mustafa',
    lastName: 'Çelik',
    tcNumber: '33445566778',
    birthDate: '1982-09-30',
    gender: 'Erkek',
    phone: '0544 567 89 01',
    email: 'mustafa.celik@email.com',
    address: 'Yenimahalle Mah. Gazi Cad. No:123 Ankara',
    bloodType: 'O+',
    status: 'Inactive',
    emergencyContact: 'Emine Çelik',
    emergencyPhone: '0545 678 90 12',
    createdAt: '2024-01-12',
    updatedAt: '2024-01-18',
    allergies: [],
    chronicDiseases: ['Migren'],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 130, diastolic: 85 },
      heartRate: 75,
      temperature: 36.6,
      oxygenSaturation: 98,
      weight: 80,
      height: 178,
      bmi: 25.2,
      recordedAt: '2024-01-18'
    }
  },
  {
    id: '6',
    fileNumber: 'HST-2024-006',
    firstName: 'Zeynep',
    lastName: 'Arslan',
    tcNumber: '77889900112',
    birthDate: '1988-12-05',
    gender: 'Kadın',
    phone: '0555 678 90 12',
    email: 'zeynep.arslan@email.com',
    address: 'Kozyatağı Mah. Bağdat Cad. No:89 Kadıköy/İstanbul',
    bloodType: 'A-',
    status: 'Active',
    emergencyContact: 'Hasan Arslan',
    emergencyPhone: '0556 789 01 23',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-25',
    allergies: [
      { id: '6', name: 'İbuprofen', allergen: 'İbuprofen', severity: 'Medium', description: 'Kaşıntı' }
    ],
    chronicDiseases: ['Hipotiroidi'],
    surgeries: [
      {
        id: '6',
        name: 'Safra Kesesi Ameliyatı',
        date: '2021-08-20',
        hospital: 'Koç Üniversitesi Hastanesi',
        doctor: 'Dr. Ayşe Kaya',
        notes: 'Laparoskopik'
      }
    ],
    vitalSigns: {
      bloodPressure: { systolic: 115, diastolic: 75 },
      heartRate: 70,
      temperature: 36.3,
      oxygenSaturation: 99,
      weight: 58,
      height: 162,
      bmi: 22.1,
      recordedAt: '2024-01-25'
    }
  },
  {
    id: '7',
    fileNumber: 'HST-2024-007',
    firstName: 'Emre',
    lastName: 'Şahin',
    tcNumber: '99001122334',
    birthDate: '1975-06-18',
    gender: 'Erkek',
    phone: '0566 789 01 23',
    email: 'emre.sahin@email.com',
    address: 'Etiler Mah. Nispetiye Cad. No:45 Beşiktaş/İstanbul',
    bloodType: 'B-',
    status: 'Critical',
    emergencyContact: 'Selin Şahin',
    emergencyPhone: '0567 890 12 34',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-24',
    allergies: [],
    chronicDiseases: ['Böbrek Yetmezliği', 'Hipertansiyon'],
    surgeries: [
      {
        id: '7',
        name: 'Böbrek Nakli',
        date: '2023-11-15',
        hospital: 'İstanbul Üniversitesi Hastanesi',
        doctor: 'Dr. Mehmet Şahin',
        notes: 'Başarılı nakil'
      }
    ],
    vitalSigns: {
      bloodPressure: { systolic: 150, diastolic: 95 },
      heartRate: 88,
      temperature: 37.0,
      oxygenSaturation: 96,
      weight: 78,
      height: 172,
      bmi: 26.4,
      recordedAt: '2024-01-24'
    }
  },
  {
    id: '8',
    fileNumber: 'HST-2024-008',
    firstName: 'Seda',
    lastName: 'Yıldız',
    tcNumber: '12233445567',
    birthDate: '1992-04-25',
    gender: 'Kadın',
    phone: '0577 890 12 34',
    email: 'seda.yildiz@email.com',
    address: 'Fenerbahçe Mah. Bağdat Cad. No:156 Kadıköy/İstanbul',
    bloodType: 'AB-',
    status: 'Active',
     emergencyContact: 'Oğuz Yıldız',
     emergencyPhone: '0578 901 23 45',
     createdAt: '2024-01-22',
     updatedAt: '2024-01-26',
     allergies: [
       { id: 'A002', name: 'Latex Alerjisi', allergen: 'Latex', severity: 'High', description: 'Cilt reaksiyonu' }
     ],
     chronicDiseases: [],
     surgeries: [],
     vitalSigns: {
       bloodPressure: { systolic: 105, diastolic: 65 },
       heartRate: 65,
       temperature: 36.2,
       oxygenSaturation: 100,
       weight: 52,
       height: 158,
       bmi: 20.8,
       recordedAt: '2024-01-26'
     }
   },
   {
     id: '9',
     fileNumber: 'HST-2024-009',
     firstName: 'Burak',
     lastName: 'Koç',
     tcNumber: '44556677889',
     birthDate: '1987-10-12',
     gender: 'Erkek',
     phone: '0588 901 23 45',
     email: 'burak.koc@email.com',
     address: 'Acıbadem Mah. Çeçen Sok. No:34 Üsküdar/İstanbul',
     bloodType: 'O+',
     status: 'Active',
    emergencyContact: 'Deniz Koç',
    emergencyPhone: '0589 012 34 56',
    createdAt: '2024-01-14',
    updatedAt: '2024-01-19',
    allergies: [],
    chronicDiseases: ['Diyabet Tip 1'],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 125, diastolic: 80 },
      heartRate: 73,
      temperature: 36.7,
      oxygenSaturation: 98,
      weight: 72,
      height: 176,
      bmi: 23.3,
      recordedAt: '2024-01-19'
    }
  },
  {
    id: '10',
    fileNumber: 'HST-2024-010',
    firstName: 'Elif',
    lastName: 'Güneş',
    tcNumber: '66778899001',
    birthDate: '1993-08-07',
    gender: 'Kadın',
    phone: '0599 012 34 56',
    email: 'elif.gunes@email.com',
    address: 'Levent Mah. Büyükdere Cad. No:78 Šişli/İstanbul',
    bloodType: 'A+',
    status: 'Active',
     emergencyContact: 'Can Güneş',
    emergencyPhone: '0590 123 45 67',
    createdAt: '2024-01-17',
    updatedAt: '2024-01-22',
    allergies: [
      { id: 'A003', name: 'Süt Ürünleri Alerjisi', allergen: 'Süt Ürünleri', severity: 'Medium', description: 'Laktoz intoleransı' }
    ],
    chronicDiseases: [],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 118, diastolic: 78 },
      heartRate: 69,
      temperature: 36.5,
      oxygenSaturation: 99,
      weight: 59,
      height: 164,
      bmi: 21.9,
      recordedAt: '2024-01-22'
    }
  },
  {
    id: '11',
    fileNumber: 'HST-2024-011',
    firstName: 'Hakan',
    lastName: 'Aydın',
    tcNumber: '88990011223',
    birthDate: '1980-01-28',
    gender: 'Erkek',
    phone: '0501 234 56 78',
    email: 'hakan.aydin@email.com',
    address: 'Maltepe Mah. Bağdat Cad. No:234 Maltepe/İstanbul',
    bloodType: 'B+',
    status: 'Inactive',
     emergencyContact: 'Aylin Aydın',
    emergencyPhone: '0502 345 67 89',
    createdAt: '2024-01-11',
    updatedAt: '2024-01-16',
    allergies: [],
    chronicDiseases: ['Kolesterol'],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 135, diastolic: 88 },
      heartRate: 76,
      temperature: 36.8,
      oxygenSaturation: 97,
      weight: 82,
      height: 179,
      bmi: 25.6,
      recordedAt: '2024-01-16'
    }
  },
  {
    id: '12',
    fileNumber: 'HST-2024-012',
    firstName: 'Merve',
    lastName: 'Öztürk',
    tcNumber: '00112233445',
    birthDate: '1996-05-16',
    gender: 'Kadın',
    phone: '0503 456 78 90',
    email: 'merve.ozturk@email.com',
    address: 'Göztepe Mah. Bağdat Cad. No:345 Kadıköy/İstanbul',
    bloodType: 'O-',
    status: 'Active',
    emergencyContact: 'Kemal Öztürk',
    emergencyPhone: '0504 567 89 01',
    createdAt: '2024-01-19',
    updatedAt: '2024-01-24',
    allergies: [
       { id: 'A004', name: 'Yumurta Alerjisi', allergen: 'Yumurta', severity: 'Medium', description: 'Mide bulantısı' }
     ],
    chronicDiseases: [],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 112, diastolic: 72 },
      heartRate: 67,
      temperature: 36.4,
      oxygenSaturation: 100,
      weight: 54,
      height: 161,
      bmi: 20.9,
      recordedAt: '2024-01-24'
    }
  },
  {
    id: '13',
    fileNumber: 'HST-2024-013',
    firstName: 'Serkan',
    lastName: 'Polat',
    tcNumber: '22334455667',
    birthDate: '1983-11-22',
    gender: 'Erkek',
    phone: '0505 678 90 12',
    email: 'serkan.polat@email.com',
    address: 'Kartal Mah. Ankara Cad. No:67 Kartal/İstanbul',
    bloodType: 'A-',
    status: 'Critical',
    emergencyContact: 'Gül Polat',
    emergencyPhone: '0506 789 01 23',
    createdAt: '2024-01-09',
    updatedAt: '2024-01-25',
    allergies: [],
    chronicDiseases: ['Epilepsi', 'Depresyon'],
    surgeries: [
      {
        id: '13',
        name: 'Beyin Tümörü Ameliyatı',
        date: '2022-09-10',
        hospital: 'Hacettepe Üniversitesi Hastanesi',
        doctor: 'Dr. Selim Özkan',
        notes: 'Başarılı operasyon'
      }
    ],
    vitalSigns: {
      bloodPressure: { systolic: 145, diastolic: 92 },
      heartRate: 82,
      temperature: 36.9,
      oxygenSaturation: 95,
      weight: 77,
      height: 174,
      bmi: 25.4,
      recordedAt: '2024-01-25'
    }
  },
  {
    id: '14',
    fileNumber: 'HST-2024-014',
    firstName: 'Gamze',
    lastName: 'Kılıç',
    tcNumber: '55667788990',
    birthDate: '1991-03-09',
    gender: 'Kadın',
    phone: '0507 890 12 34',
    email: 'gamze.kilic@email.com',
    address: 'Pendik Mah. İstanbul Cad. No:89 Pendik/İstanbul',
    bloodType: 'AB+',
    status: 'Active',
    emergencyContact: 'Murat Kılıç',
    emergencyPhone: '0508 901 23 45',
    createdAt: '2024-01-21',
    updatedAt: '2024-01-26',
    allergies: [
       { id: 'A005', name: 'Kedi Tüyü Alerjisi', allergen: 'Kedi Tüyü', severity: 'Medium', description: 'Astım atağı' }
     ],
    chronicDiseases: ['Astım'],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 108, diastolic: 68 },
      heartRate: 71,
      temperature: 36.3,
      oxygenSaturation: 98,
      weight: 56,
      height: 159,
      bmi: 22.2,
      recordedAt: '2024-01-26'
    }
  },
  {
    id: '15',
    fileNumber: 'HST-2024-015',
    firstName: 'Tolga',
    lastName: 'Erdoğan',
    tcNumber: '77889900112',
    birthDate: '1986-07-14',
    gender: 'Erkek',
    phone: '0509 012 34 56',
    email: 'tolga.erdogan@email.com',
    address: 'Beykoz Mah. Çubuklu Cad. No:123 Beykoz/İstanbul',
    bloodType: 'B-',
    status: 'Active',
    emergencyContact: 'Pınar Erdoğan',
    emergencyPhone: '0510 123 45 67',
    createdAt: '2024-01-13',
    updatedAt: '2024-01-20',
    allergies: [],
    chronicDiseases: ['Gastrit'],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 122, diastolic: 79 },
      heartRate: 74,
      temperature: 36.6,
      oxygenSaturation: 99,
      weight: 79,
      height: 177,
      bmi: 25.2,
      recordedAt: '2024-01-20'
    }
  },
  {
    id: '16',
    fileNumber: 'HST-2024-016',
    firstName: 'Sibel',
    lastName: 'Çakır',
    tcNumber: '99001122334',
    birthDate: '1994-12-31',
    gender: 'Kadın',
    phone: '0511 234 56 78',
    email: 'sibel.cakir@email.com',
    address: 'Tuzla Mah. Sahil Yolu No:45 Tuzla/İstanbul',
    bloodType: 'O+',
    status: 'Active',
    emergencyContact: 'Cem Çakır',
    emergencyPhone: '0512 345 67 89',
    createdAt: '2024-01-23',
    updatedAt: '2024-01-27',
    allergies: [
       { id: 'A006', name: 'Çilek Alerjisi', allergen: 'Çilek', severity: 'Low', description: 'Hafif kaşıntı' }
     ],
    chronicDiseases: [],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 114, diastolic: 74 },
      heartRate: 66,
      temperature: 36.2,
      oxygenSaturation: 100,
      weight: 53,
      height: 157,
      bmi: 21.5,
      recordedAt: '2024-01-27'
    }
  },
  {
    id: '17',
    fileNumber: 'HST-2024-017',
    firstName: 'Cem',
    lastName: 'Başaran',
    tcNumber: '11223344556',
    birthDate: '1979-09-03',
    gender: 'Erkek',
    phone: '0513 456 78 90',
    email: 'cem.basaran@email.com',
    address: 'Sarıyer Mah. Büyükdere Cad. No:234 Sarıyer/İstanbul',
    bloodType: 'A+',
    status: 'Inactive',
    emergencyContact: 'Neslihan Başaran',
    emergencyPhone: '0514 567 89 01',
    createdAt: '2024-01-07',
    updatedAt: '2024-01-15',
    allergies: [],
    chronicDiseases: ['Romatizma'],
    surgeries: [
      {
        id: '17',
        name: 'Diz Protezi',
        date: '2023-06-20',
        hospital: 'Amerikan Hastanesi',
        doctor: 'Dr. Ayşe Kaya',
        notes: 'Sol diz'
      }
    ],
    vitalSigns: {
      bloodPressure: { systolic: 128, diastolic: 82 },
      heartRate: 77,
      temperature: 36.7,
      oxygenSaturation: 98,
      weight: 81,
      height: 175,
      bmi: 26.4,
      recordedAt: '2024-01-15'
    }
  },
  {
    id: '18',
    fileNumber: 'HST-2024-018',
    firstName: 'Pınar',
    lastName: 'Doğan',
    tcNumber: '33445566778',
    birthDate: '1989-04-17',
    gender: 'Kadın',
    phone: '0515 678 90 12',
    email: 'pinar.dogan@email.com',
    address: 'Bakırköy Mah. Atatürk Bulvarı No:156 Bakırköy/İstanbul',
    bloodType: 'B+',
    status: 'Active',
    emergencyContact: 'Erhan Doğan',
    emergencyPhone: '0516 789 01 23',
    createdAt: '2024-01-24',
    updatedAt: '2024-01-28',
    allergies: [
       { id: 'A007', name: 'Polen Alerjisi', allergen: 'Polen', severity: 'Medium', description: 'Mevsimsel alerji' }
     ],
    chronicDiseases: ['Sinüzit'],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 116, diastolic: 76 },
      heartRate: 68,
      temperature: 36.4,
      oxygenSaturation: 99,
      weight: 57,
      height: 163,
      bmi: 21.4,
      recordedAt: '2024-01-28'
    }
  },
  {
    id: '19',
    fileNumber: 'HST-2024-019',
    firstName: 'Kemal',
    lastName: 'Özdemir',
    tcNumber: '55667788990',
    birthDate: '1984-08-26',
    gender: 'Erkek',
    phone: '0517 890 12 34',
    email: 'kemal.ozdemir@email.com',
    address: 'Zeytinburnu Mah. Kennedy Cad. No:78 Zeytinburnu/İstanbul',
    bloodType: 'AB-',
    status: 'Critical',
    emergencyContact: 'Sevgi Özdemir',
    emergencyPhone: '0518 901 23 45',
    createdAt: '2024-01-06',
    updatedAt: '2024-01-27',
    allergies: [],
    chronicDiseases: ['Karaciğer Sirozu', 'Hepatit B'],
    surgeries: [
      {
        id: '19',
        name: 'Karaciğer Biyopsisi',
        date: '2023-12-05',
        hospital: 'İstanbul Üniversitesi Hastanesi',
        doctor: 'Dr. Murat Demir',
        notes: 'Tanı amaçlı'
      }
    ],
    vitalSigns: {
      bloodPressure: { systolic: 155, diastolic: 98 },
      heartRate: 90,
      temperature: 37.1,
      oxygenSaturation: 93,
      weight: 73,
      height: 170,
      bmi: 25.3,
      recordedAt: '2024-01-27'
    }
  },
  {
    id: '20',
    fileNumber: 'HST-2024-020',
    firstName: 'Deniz',
    lastName: 'Karaca',
    tcNumber: '77889900112',
    birthDate: '1997-01-11',
    gender: 'Kadın',
    phone: '0519 012 34 56',
    email: 'deniz.karaca@email.com',
    address: 'Florya Mah. Sahil Yolu No:90 Bakırköy/İstanbul',
    bloodType: 'O+',
    status: 'Active',
    emergencyContact: 'Berk Karaca',
    emergencyPhone: '0520 123 45 67',
    createdAt: '2024-01-25',
    updatedAt: '2024-01-29',
    allergies: [
       { id: 'A008', name: 'Antibiyotik Alerjisi', allergen: 'Antibiyotik', severity: 'High', description: 'Cilt döküntüsü' }
     ],
    chronicDiseases: [],
    surgeries: [],
    vitalSigns: {
      bloodPressure: { systolic: 110, diastolic: 70 },
      heartRate: 64,
      temperature: 36.1,
      oxygenSaturation: 100,
      weight: 51,
      height: 156,
      bmi: 21.0,
      recordedAt: '2024-01-29'
    }
  }
]

export const sampleExaminations: Examination[] = [
  {
    id: '1',
    patientId: '1',
    date: '2024-01-20T09:30:00Z',
    doctor: 'Dr. Ahmet Yılmaz',
    complaint: 'Baş ağrısı ve yorgunluk',
    diagnosis: 'Hipertansiyon kontrolü',
    treatment: 'İlaç dozajı artırıldı',
    vitalSigns: {
      temperature: 36.5,
      bloodPressure: { systolic: 150, diastolic: 95 },
      heartRate: 78,
      respiratoryRate: 16,
      oxygenSaturation: 98,
      weight: 85,
      height: 175
    },
    notes: 'Hasta ilaçlarını düzenli kullanıyor'
  },
  {
    id: '2',
    patientId: '2',
    date: '2024-01-18T14:15:00Z',
    doctor: 'Dr. Ayşe Demir',
    complaint: 'Nefes darlığı',
    diagnosis: 'Astım atağı',
    treatment: 'Bronkodilatör tedavi',
    vitalSigns: {
      temperature: 36.8,
      bloodPressure: { systolic: 120, diastolic: 80 },
      heartRate: 95,
      respiratoryRate: 22,
      oxygenSaturation: 94,
      weight: 62,
      height: 165
    },
    notes: 'İnhaler kullanımı tekrar gösterildi'
  }
]

export const sampleLabResults: LabResult[] = [
  {
    id: '1',
    patientId: '1',
    testName: 'Tam Kan Sayımı',
    date: '2024-01-19T08:00:00Z',
    status: 'Tamamlandı',
    doctor: 'Dr. Mehmet Özkan',
    results: [
      {
        parameter: 'Hemoglobin',
        value: 14.2,
        unit: 'g/dL',
        normalRange: '12.0-16.0',
        isAbnormal: false
      },
      {
        parameter: 'Lökosit',
        value: 8500,
        unit: '/μL',
        normalRange: '4000-10000',
        isAbnormal: false
      },
      {
        parameter: 'Trombosit',
        value: 320000,
        unit: '/μL',
        normalRange: '150000-400000',
        isAbnormal: false
      }
    ]
  },
  {
    id: '2',
    patientId: '4',
    testName: 'HbA1c',
    date: '2024-01-21T07:30:00Z',
    status: 'Tamamlandı',
    doctor: 'Dr. Fatma Kaya',
    results: [
      {
        parameter: 'HbA1c',
        value: 8.2,
        unit: '%',
        normalRange: '<7.0',
        isAbnormal: true
      }
    ]
  }
]

export const samplePrescriptions: Prescription[] = [
  {
    id: '1',
    patientId: '1',
    date: '2024-01-20T09:45:00Z',
    doctor: 'Dr. Ahmet Yılmaz',
    status: 'Active',
    medications: [
      {
        id: '1',
        name: 'Amlodipine 10mg',
        dosage: '10mg',
        frequency: 'Günde 1 kez',
        duration: '30 gün',
        instructions: 'Sabah aç karnına',
        startDate: '2024-01-20',
        endDate: '2024-02-19'
      },
      {
        id: '2',
        name: 'Metformin 500mg',
        dosage: '500mg',
        frequency: 'Günde 2 kez',
        duration: '30 gün',
        instructions: 'Yemeklerden sonra',
        startDate: '2024-01-20',
        endDate: '2024-02-19'
      }
    ]
  }
]

export const dashboardStats: DashboardStats = {
  totalPatients: 20,
  activePatients: 14,
  criticalPatients: 4,
  newPatientsThisMonth: 8,
  totalAppointments: 45,
  todayAppointments: 7,
  pendingTests: 12,
  completedTests: 28,
  newRegistrations: 5,
  criticalAlerts: 3
}

export const chartData: ChartData[] = [
  { date: '2024-01-15', patients: 12 },
  { date: '2024-01-16', patients: 8 },
  { date: '2024-01-17', patients: 15 },
  { date: '2024-01-18', patients: 10 },
  { date: '2024-01-19', patients: 18 },
  { date: '2024-01-20', patients: 14 },
  { date: '2024-01-21', patients: 9 }
]