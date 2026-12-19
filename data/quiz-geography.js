// Geography — 25 Most-Wanted TNPSC Group 4 MCQs (Units 1–7)
(function () {
  const mk = (cid, sub, arr) =>
    arr.map(([difficulty, q, options, answer, explanation], i) => ({
      id: `${cid}-${i + 1}`,
      chapterId: cid,
      subtopic: sub,
      difficulty,
      q,
      options,
      answer,
      explanation
    }));

  const chapters = [
    {
      id: 'geo-units',
      title: 'Geography Units 1–7 (Most Wanted)',
      std: '10th',
      questions: mk('geo-units', 'Geography Units 1–7', [
        ['Easy', 'Through which standard meridian is the Indian Standard Time (IST) calculated?', ['82°30′ East', '82°30′ West', '75°30′ East', '90°00′ East'], 0, 'IST is calculated along 82°30′ E passing near Mirzapur (UP), 5h 30m ahead of GMT.'],
        ['Easy', 'Which is the highest peak in the Himalayas located within undisputed Indian territory?', ['Nanda Devi', 'Kanchenjunga', 'Kamet', 'Mount Everest'], 1, 'Kanchenjunga (8,586 m) in Sikkim is the highest Himalayan peak in India excluding PoK.'],
        ['Medium', 'Which river is famously called the "Sorrow of Bihar"?', ['Damodar', 'Mahanadi', 'Kosi', 'Ganga'], 2, 'The Kosi river frequently shifts course and causes devastating floods in Bihar.'],
        ['Easy', 'The southeastern coastal plain along Tamil Nadu and Andhra Pradesh is known as:', ['Malabar Coast', 'Konkan Coast', 'Coromandel Coast', 'Northern Circars'], 2, 'The Coromandel Coast stretches along the Bay of Bengal coast of Tamil Nadu and Andhra Pradesh.'],
        ['Easy', 'Which monsoon brings the maximum annual rainfall to Tamil Nadu?', ['Southwest Monsoon', 'Northeast Monsoon', 'Western Disturbances', 'Pre-monsoon Showers'], 1, 'Tamil Nadu receives nearly 48% of its annual rainfall from the Northeast Monsoon (Oct–Dec).'],
        ['Medium', 'Which place in India receives the highest average annual rainfall in the world?', ['Cherrapunji', 'Mawsynram', 'Agumbe', 'Mahabaleshwar'], 1, 'Mawsynram in the Khasi Hills of Meghalaya receives about 1,187 cm of annual rainfall.'],
        ['Medium', 'Sundari trees are characteristically found in which forest type?', ['Tropical Evergreen', 'Tropical Deciduous', 'Mangrove (Tidal) Forests', 'Alpine Forests'], 2, 'Mangrove forests in the Sundarbans delta are dominated by Sundari trees.'],
        ['Easy', 'Black soil (Regur soil) is most ideal for the cultivation of:', ['Wheat', 'Tea', 'Cotton', 'Jute'], 2, 'Black soil retains moisture well and is rich in clay, lime, and iron — ideal for cotton.'],
        ['Medium', 'Which Indian state/UT is the largest producer of Saffron?', ['Himachal Pradesh', 'Uttarakhand', 'Jammu & Kashmir', 'Arunachal Pradesh'], 2, 'Karewa soils in the Kashmir Valley are famous for saffron (Zafran) cultivation.'],
        ['Easy', 'The Hirakud Dam is constructed across which river?', ['Godavari', 'Mahanadi', 'Krishna', 'Narmada'], 1, 'Hirakud Dam in Odisha is built across the Mahanadi river.'],
        ['Medium', 'Which mineral is commonly called "Black Gold" in Indian Geography?', ['Iron ore', 'Manganese', 'Coal', 'Bauxite'], 2, 'Coal is termed "Black Gold" due to its vast commercial and energy significance.'],
        ['Easy', 'Which city is called the "Manchester of South India"?', ['Chennai', 'Madurai', 'Coimbatore', 'Tiruppur'], 2, 'Coimbatore has a dense concentration of cotton textile mills.'],
        ['Medium', 'Which is the longest National Highway in India (Srinagar to Kanyakumari)?', ['NH-7', 'NH-44', 'NH-48', 'NH-19'], 1, 'NH-44 is India’s longest North-South National Highway.'],
        ['Easy', 'Which Indian state had the highest population density in the 2011 Census?', ['West Bengal', 'Uttar Pradesh', 'Bihar', 'Kerala'], 2, 'Bihar recorded 1,106 persons per sq. km, the highest among Indian states.'],
        ['Easy', 'Which is the highest peak in Tamil Nadu?', ['Anaimudi', 'Doddabetta', 'Mahendragiri', 'Velliangiri'], 1, 'Doddabetta (2,637 m) in the Nilgiri Hills is the highest peak in Tamil Nadu.'],
        ['Medium', 'The Palghat Gap lies between which two hill ranges?', ['Nilgiris and Anaimalai Hills', 'Cardamom and Palani Hills', 'Shevaroy and Javadi Hills', 'Kolli and Pachamalai Hills'], 0, 'The Palghat (Palakkad) Gap separates the Nilgiris to the north from the Anaimalai Hills to the south.'],
        ['Easy', 'Which river is known as the "Ganga of South India" (Dakshin Ganga) in Tamil Nadu?', ['Vaigai', 'Cauvery', 'Thamirabarani', 'Palar'], 1, 'The Cauvery originates at Talakaveri in Karnataka and is revered as Ponni / Dakshin Ganga.'],
        ['Medium', 'Which district is known as the "Rice Bowl of Tamil Nadu"?', ['Madurai', 'Thanjavur', 'Erode', 'Villupuram'], 1, 'Thanjavur in the fertile Cauvery delta is the Rice Bowl of Tamil Nadu.'],
        ['Hard', 'Vedanthangal Bird Sanctuary is located in which district of Tamil Nadu?', ['Chengalpattu', 'Ramanathapuram', 'Nagapattinam', 'Thiruvarur'], 0, 'Vedanthangal Bird Sanctuary is situated in Chengalpattu district.'],
        ['Medium', 'Which major port in Tamil Nadu is an artificial harbor on the Coromandel Coast?', ['Thoothukudi Port', 'Ennore (Kamarajar) Port', 'Chennai Port', 'Nagapattinam Port'], 2, 'Chennai Port is an artificial all-weather harbor and one of India’s oldest major ports.'],
        ['Easy', 'Which line of latitude divides India into nearly two equal halves?', ['Equator', 'Tropic of Cancer (23°30′ N)', 'Tropic of Capricorn', 'Arctic Circle'], 1, 'The Tropic of Cancer passes through 8 Indian states, dividing India roughly in half.'],
        ['Medium', 'Which river flows westward into the Arabian Sea through a rift valley?', ['Godavari', 'Krishna', 'Narmada', 'Cauvery'], 2, 'The Narmada and Tapi rivers flow westwards through rift valleys into the Arabian Sea.'],
        ['Easy', 'Which soil covers the largest geographical area in India?', ['Black soil', 'Red soil', 'Alluvial soil', 'Laterite soil'], 2, 'Alluvial soil covers the vast Northern Plains and coastal deltas, making it the most widespread soil.'],
        ['Medium', 'Which strait separates India from Sri Lanka?', ['Malacca Strait', 'Palk Strait', 'Hormuz Strait', 'Bering Strait'], 1, 'The Palk Strait and Gulf of Mannar separate Tamil Nadu (India) from Sri Lanka.'],
        ['Easy', 'Which is the only perennial river flowing through southern Tamil Nadu (Tirunelveli–Thoothukudi)?', ['Vaigai', 'Thamirabarani', 'Palar', 'Ponnaiyar'], 1, 'The Thamirabarani originates in the Pothigai Hills and is the only perennial river of Tamil Nadu.']
      ])
    }
  ];

  window.TNPSC_QUIZZES = window.TNPSC_QUIZZES || {};
  window.TNPSC_QUIZZES.geography = {
    id: 'geography',
    title: 'Geography (புவியியல்)',
    subtitle: 'Units 1–7: India Location, Monsoon, Rivers, Soils, Agriculture, Transport & Tamil Nadu',
    icon: '🌍',
    color: '#0284c7',
    chapters,
    questions: chapters.flatMap((c) => c.questions)
  };
})();
