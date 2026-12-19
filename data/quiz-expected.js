// Most Expected TNPSC Group 4 Questions (Bonus AI Exam Picks)
// 4 Sub-Topics × 25 Questions = 100 High-Yield MCQs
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
      id: 'exp-tamil',
      title: 'Thirukkural, Tamil Heritage & Literature',
      std: 'Expected',
      questions: mk('exp-tamil', 'Most Expected — Tamil & Thirukkural', [
        ['Easy', 'How many chapters (Adhikarams) and couplets (Kurals) are in the Thirukkural?', ['100 / 1000', '133 / 1330', '120 / 1200', '108 / 1080'], 1, 'Thirukkural has 133 Adhikarams divided into Aram (38), Porul (70), and Inbam (25) — 10 couplets each.'],
        ['Easy', 'Which famous Tamil epic was written by Ilango Adigal?', ['Manimekalai', 'Silappadikaram', 'Jivaka Chintamani', 'Kundalakesi'], 1, 'Silappadikaram tells the story of Kannagi and Kovalan across Puhar, Madurai, and Vanji.'],
        ['Easy', 'Who authored "Manimekalai", the sequel epic to Silappadikaram?', ['Ilango Adigal', 'Seethalai Sathanar', 'Tiruttakkathevar', 'Kamban'], 1, 'One of the Five Great Epics (Aimperum Kappiyangal) of Tamil literature.'],
        ['Easy', 'Which is the oldest extant Tamil grammar work?', ['Nannul', 'Tolkappiyam', 'Yapparungalam', 'Agathiyam'], 1, 'Authored by Tolkappiyar, divided into Ezhuthu, Sol, and Porul.'],
        ['Medium', 'Which book is famously called the "Ulagappothumarai" (Universal Veda)?', ['Thirukkural', 'Naladiyar', 'Aathichudi', 'Purananuru'], 0, 'Thirukkural transcends religion, caste, region, and era.'],
        ['Easy', 'Who wrote "Naladiyar" (400 quatrains of ethical wisdom)?', ['Thiruvalluvar', 'Jain monks (Samanamunivargal)', 'Avvaiyar', 'Kabilar'], 1, 'Paired with Thirukkural in the proverb "Aalum velum pallukkuruthi; naalum irandum sollukkuruthi".'],
        ['Easy', 'Which Tamil poet wrote "Aathichudi" and "Konrai Vendhan"?', ['Kamban', 'Avvaiyar', 'Bharathi', 'Bharathidasan'], 1, 'Timeless single-line moral aphorisms for children and society.'],
        ['Medium', 'In which excavation site in Sivagangai district were rich urban Sangam-age artifacts and Tamil-Brahmi inscriptions discovered?', ['Adichanallur', 'Keezhadi (Keeladi)', 'Korkai', 'Poompuhar'], 1, 'Keezhadi pushes back literate urban civilization in Tamil Nadu to the 6th century BCE.'],
        ['Easy', 'Which Sangam text celebrates the heroic deeds, wars, and charity of ancient Tamil kings?', ['Akananuru', 'Purananuru', 'Kurunthokai', 'Natrinai'], 1, 'Part of Ettuthokai (Eight Anthologies).'],
        ['Medium', 'What are the five ancient Tamil landscapes (Ain-thinai) in Sangam literature?', ['Kurinji, Mullai, Marudham, Neithal, Palai', 'Hills, Lakes, Snow, Fire, Sea', 'Aram, Porul, Inbam', 'Chera, Chola, Pandya'], 0, 'Kurinji (hills), Mullai (forest), Marudham (farmland), Neithal (coast), Palai (arid).'],
        ['Easy', 'Who translated the Thirukkural into English (1886)?', ['Robert Caldwell', 'G. U. Pope', 'Constantine Beschi (Veeramamunivar)', 'Max Müller'], 1, 'G. U. Pope also translated Thiruvasagam; Veeramamunivar translated Kural into Latin.'],
        ['Easy', 'Who wrote "Comparative Grammar of the Dravidian or South-Indian Family of Languages" (1856)?', ['G. U. Pope', 'Robert Caldwell', 'Ziegenbalg', 'U. V. Swaminatha Iyer'], 1, 'Established the independent antiquity of the Dravidian language family.'],
        ['Easy', 'Who is revered as "Tamil Thatha" (Grandfather of Tamil) for rescuing palm-leaf Sangam manuscripts?', ['C. W. Damodaram Pillai', 'U. V. Swaminatha Iyer', 'Maraimalai Adigal', 'Thiru Vi Ka'], 1, 'Edited and printed Silappadikaram, Jivaka Chintamani, Manimekalai, and Purananuru.'],
        ['Medium', 'Who compiled "Thembavani", a Tamil Christian epic?', ['G. U. Pope', 'Veeramamunivar (Constantine Beschi)', 'Robert Caldwell', 'Vedanayagam Pillai'], 1, 'Also introduced major reforms in Tamil script.'],
        ['Easy', 'Who wrote the Tamil song "Tamil Thai Vazhthu" (Neerarum Kadaludutha)?', ['Subramania Bharati', 'Manonmaniam Sundaram Pillai', 'Bharathidasan', 'Kavimani'], 1, 'Declared the official State Song of Tamil Nadu in 1970 (composed by M. S. Viswanathan).'],
        ['Easy', 'Who was called "Puratchi Kavignar" (Revolutionary Poet) and "Pavendar"?', ['Subramania Bharati', 'Bharathidasan (Kanaka Subburathinam)', 'Namakkal Kavignar', 'Kannadasan'], 1, 'Wrote "Thamizhukku Amudhendru Per".'],
        ['Medium', 'Which Tamil poet is called "Kavimani"?', ['Desigavinayagam Pillai', 'Ramalingam Pillai', 'Sudhanandha Bharati', 'Vani Dasan'], 0, 'Known for simple, musical Tamil verses including "Marumakkal Vazhi Manmiyam".'],
        ['Easy', 'Who was known as "Namakkal Kavignar" and the first Poet Laureate of Tamil Nadu?', ['V. Ramalingam Pillai', 'Bharathidasan', 'Kannadasan', 'Mu. Mehta'], 0, 'Wrote "Kaththiyinri Raththaminri Yuththam Ondru Varugudhu".'],
        ['Medium', 'Who authored the classic Tamil novel "Prathapa Mudaliyar Charithiram" (first Tamil novel, 1879)?', ['Mayuram Vedanayagam Pillai', 'Kalki', 'Pudumaipithan', 'Akilan'], 0, 'A landmark in modern Tamil prose.'],
        ['Easy', 'Which famous Tamil historical novelist wrote "Ponniyin Selvan" and "Sivagamiyin Sapatham"?', ['Sandilyan', 'Kalki Krishnamurthy', 'Jeyakanthan', 'Indira Parthasarathy'], 1, 'Serialized in Kalki weekly magazine.'],
        ['Easy', 'What does the Thirukkural quote "Pirappokkum Ella Uyirkkum" mean?', ['Wealth is supreme', 'All human beings are equal by birth', 'Silence is golden', 'Kings are divine'], 1, 'A cornerstone quote frequently asked in TNPSC Group 4.'],
        ['Medium', 'Which ancient Tamil text is a collection of ten long poems (Pattupattu) praising Karikala Chola’s port Puhar?', ['Maduraikanchi', 'Pattinappalai', 'Thirumurugatrupadai', 'Mullaippattu'], 1, 'Composed by Kadiyalur Uruthirankannanar.'],
        ['Easy', 'Where is the grand 133-foot Thiruvalluvar Statue located?', ['Rameswaram', 'Kanyakumari', 'Chennai', 'Madurai'], 1, 'Unveiled on 1 January 2000; 133 ft represents 133 Adhikarams.'],
        ['Medium', 'Which ancient port city of the Pandyas was world-famous for pearl fisheries?', ['Korkai', 'Puhar', 'Musiri', 'Arikamedu'], 0, 'Korkai (near Thoothukudi) was a major Pandya maritime port.'],
        ['Easy', 'Who won the Sahitya Akademi Award for the Tamil work "Chitirappavai" (also Jnanpith)?', ['Akilan', 'Jeyakanthan', 'Kalki', 'Bharathi'], 0, 'Akilan (1975) and Jeyakanthan (2002) are Tamil Jnanpith awardees.']
      ])
    },
    {
      id: 'exp-science',
      title: 'General Science (Physics, Chemistry & Bio)',
      std: 'Expected',
      questions: mk('exp-science', 'Most Expected — General Science', [
        ['Easy', 'What is the SI unit of Force?', ['Joule', 'Newton', 'Watt', 'Pascal'], 1, '1 Newton = 1 kg·m/s².'],
        ['Easy', 'What is the SI unit of Electric Current?', ['Volt', 'Ohm', 'Ampere', 'Coulomb'], 2, 'Volt = Potential diff; Ohm = Resistance; Watt = Power.'],
        ['Easy', 'Which instrument is used to measure atmospheric pressure?', ['Thermometer', 'Barometer', 'Hygrometer', 'Anemometer'], 1, 'Hygrometer measures humidity; Anemometer measures wind speed.'],
        ['Easy', 'Which vitamin is produced in the human skin in the presence of sunlight?', ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'], 3, 'Deficiency of Vitamin D causes Rickets in children.'],
        ['Easy', 'Deficiency of Iron in the human body causes:', ['Scurvy', 'Anaemia', 'Goitre', 'Night Blindness'], 1, 'Iodine deficiency causes Goitre; Vitamin A deficiency causes Night Blindness.'],
        ['Easy', 'Which is the powerhouse of the living cell?', ['Ribosome', 'Mitochondria', 'Golgi body', 'Lysosome'], 1, 'Mitochondria generate ATP via cellular respiration.'],
        ['Easy', 'Which gas is most abundant in Earth’s atmosphere (~78%)?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'], 1, 'Oxygen accounts for ~21%; CO₂ ~0.04%.'],
        ['Easy', 'What is the chemical formula of Baking Soda?', ['NaCl', 'NaHCO₃', 'Na₂CO₃', 'CaCO₃'], 1, 'Sodium Bicarbonate (NaHCO₃); Washing soda is Na₂CO₃.'],
        ['Easy', 'What is the pH value of pure neutral water at 25°C?', ['0', '5', '7', '14'], 2, 'Below 7 is acidic; above 7 is basic/alkaline.'],
        ['Easy', 'Which metal is liquid at room temperature?', ['Sodium', 'Mercury', 'Aluminium', 'Copper'], 1, 'Bromine is the only non-metal that is liquid at room temperature.'],
        ['Easy', 'Which blood group is called the "Universal Donor"?', ['AB+', 'O− (O Negative)', 'A+', 'B−'], 1, 'AB+ is the Universal Recipient.'],
        ['Easy', 'Which gland in the human body is called the "Master Gland"?', ['Thyroid', 'Pituitary Gland', 'Pancreas', 'Adrenal'], 1, 'Located at the base of the brain; controls other endocrine glands.'],
        ['Easy', 'Insulin is secreted by which organ?', ['Liver', 'Pancreas (Islets of Langerhans)', 'Kidney', 'Spleen'], 1, 'Deficiency leads to Diabetes mellitus.'],
        ['Easy', 'Which mirror is used as a rear-view mirror in vehicles?', ['Concave mirror', 'Convex mirror', 'Plane mirror', 'Parabolic mirror'], 1, 'Provides a wider field of view and always forms upright diminished images.'],
        ['Easy', 'Which phenomenon causes the sky to appear blue?', ['Reflection', 'Scattering of light (Rayleigh scattering)', 'Diffraction', 'Polarization'], 1, 'Shorter blue wavelengths scatter more strongly.'],
        ['Medium', 'What is the chemical name of "Plaster of Paris"?', ['Calcium Carbonate', 'Calcium Sulphate Hemihydrate', 'Sodium Hydroxide', 'Magnesium Sulphate'], 1, 'Formula: CaSO₄·½H₂O.'],
        ['Easy', 'Which gas is known as "Laughing Gas"?', ['Nitric oxide', 'Nitrous oxide (N₂O)', 'Methane', 'Ammonia'], 1, 'Used in mild dental anaesthesia.'],
        ['Easy', 'Which organelle is called the "Suicidal Bag" of the cell?', ['Nucleus', 'Lysosome', 'Vacuole', 'Plastid'], 1, 'Contains hydrolytic digestive enzymes.'],
        ['Easy', 'What is the normal resting blood pressure of a healthy adult?', ['100/60 mmHg', '120/80 mmHg', '140/90 mmHg', '160/100 mmHg'], 1, '120 systolic / 80 diastolic.'],
        ['Easy', 'Which plant tissue transports water and minerals from roots to leaves?', ['Phloem', 'Xylem', 'Cambium', 'Cortex'], 1, 'Phloem transports food (photosynthates).'],
        ['Medium', 'Who discovered Penicillin (the first antibiotic) in 1928?', ['Louis Pasteur', 'Alexander Fleming', 'Edward Jenner', 'Robert Koch'], 1, 'Edward Jenner discovered the smallpox vaccine.'],
        ['Easy', 'Which planet is known as the "Red Planet"?', ['Venus', 'Mars', 'Jupiter', 'Saturn'], 1, 'Iron oxide (rust) on its surface gives Mars its reddish color.'],
        ['Easy', 'Which device converts mechanical energy into electrical energy?', ['Electric Motor', 'Electric Generator (Dynamo)', 'Transformer', 'Voltmeter'], 1, 'Motor converts electrical → mechanical energy.'],
        ['Medium', 'What is the approximate speed of light in vacuum?', ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10⁵ m/s', '3 × 10¹⁰ m/s'], 1, '300,000 km per second.'],
        ['Easy', 'Which element is essential for the production of Chlorophyll in plants?', ['Calcium', 'Magnesium', 'Sodium', 'Potassium'], 1, 'Magnesium sits at the center of the chlorophyll molecule.']
      ])
    },
    {
      id: 'exp-ca',
      title: 'Current Affairs, Awards, Space & Summits',
      std: 'Expected',
      questions: mk('exp-ca', 'Most Expected — Current Affairs & GK', [
        ['Easy', 'Which ISRO mission made India the FIRST country to land softly near the Moon’s South Pole (Aug 2023)?', ['Chandrayaan-2', 'Chandrayaan-3 (Vikram & Pragyan)', 'Mangalyaan', 'Aditya-L1'], 1, 'Landing spot named "Shiv Shakti Point"; Aug 23 is National Space Day.'],
        ['Easy', 'What is India’s first dedicated solar observation mission placed at Lagrange Point L1?', ['Gaganyaan', 'Aditya-L1', 'XPoSat', 'NISAR'], 1, 'Launched aboard PSLV-C57 on 2 September 2023.'],
        ['Easy', 'On which date is "National Space Day" celebrated in India?', ['15 August', '23 August', '28 February', '14 November'], 1, 'Marks Chandrayaan-3’s historic lunar landing on 23 August 2023.'],
        ['Easy', 'Which is India’s first human spaceflight programme?', ['Shukrayaan', 'Gaganyaan', 'Aditya-L1', 'Samudrayaan'], 1, 'Aims to send Indian astronauts (Vyomnauts) to Low Earth Orbit.'],
        ['Easy', 'What is India’s highest civilian award?', ['Padma Vibhushan', 'Bharat Ratna', 'Padma Bhushan', 'Ashoka Chakra'], 1, 'First awarded in 1954 to C. Rajagopalachari, S. Radhakrishnan & C. V. Raman.'],
        ['Easy', 'Who is the "Missile Man of India" and former President born in Rameswaram?', ['Vikram Sarabhai', 'Dr. A. P. J. Abdul Kalam', 'C. V. Raman', 'Homi Bhabha'], 1, '11th President of India (2002–2007).'],
        ['Easy', 'Who won India’s first Olympic gold medal in Athletics (Javelin Throw, Tokyo 2020)?', ['Abhinav Bindra', 'Neeraj Chopra', 'P. V. Sindhu', 'Manu Bhaker'], 1, '7 August is celebrated as National Javelin Day.'],
        ['Easy', 'Who became the youngest-ever World Chess Champion in 2024 (hailing from Chennai, Tamil Nadu)?', ['R. Praggnanandhaa', 'D. Gukesh', 'Viswanathan Anand', 'Vidit Gujrathi'], 1, 'Dommaraju Gukesh defeated Ding Liren at age 18 in December 2024.'],
        ['Easy', 'When is National Science Day celebrated in India?', ['28 February', '5 June', '11 May', '22 December'], 0, 'Marks Sir C. V. Raman’s discovery of the Raman Effect (1928).'],
        ['Easy', 'When is National Mathematics Day celebrated (honouring Srinivasa Ramanujan)?', ['28 February', '22 December', '15 September', '14 November'], 1, 'Srinivasa Ramanujan was born in Erode / Kumbakonam, Tamil Nadu.'],
        ['Easy', 'Who is honoured on National Engineers’ Day (15 September)?', ['Homi Bhabha', 'Sir M. Visvesvaraya', 'Abdul Kalam', 'Vikram Sarabhai'], 1, 'Celebrated for pioneering civil engineering works in India.'],
        ['Easy', 'When is World Environment Day celebrated globally?', ['22 April', '5 June', '16 September', '22 March'], 1, 'April 22 = Earth Day; March 22 = Water Day; Sept 16 = Ozone Day.'],
        ['Easy', 'Which is the theme of India’s G20 Presidency (2023)?', ['One Earth, One Family, One Future (Vasudhaiva Kutumbakam)', 'Digital World', 'Green Trade', 'Peace First'], 0, 'New Delhi Declaration adopted unanimously.'],
        ['Easy', 'Which organization was admitted as a permanent member of the G20 during India’s Presidency?', ['ASEAN', 'African Union (AU)', 'SAARC', 'OPEC'], 1, 'Expanded G20 participation to 55 African nations.'],
        ['Easy', 'Where is the headquarters of ISRO located?', ['Sriharikota', 'Bengaluru', 'Thiruvananthapuram', 'Hyderabad'], 1, 'Launchpad (Satish Dhawan Space Centre) is at Sriharikota, Andhra Pradesh.'],
        ['Easy', 'Which country hosted the 2024 Summer Olympics?', ['Tokyo', 'Paris', 'Los Angeles', 'London'], 1, '2028 Summer Olympics will be hosted by Los Angeles (USA).'],
        ['Medium', 'Which Indian actress/dancer or scientist? Who was the first Indian to win a Nobel Prize (1913)?', ['C. V. Raman', 'Rabindranath Tagore', 'Mother Teresa', 'Amartya Sen'], 1, 'Won Literature Nobel for "Gitanjali".'],
        ['Easy', 'What is the highest sports honour in India?', ['Arjuna Award', 'Major Dhyan Chand Khel Ratna Award', 'Dronacharya Award', 'Padma Shri'], 1, 'Renamed in 2021 after hockey legend Major Dhyan Chand.'],
        ['Easy', 'Where is India’s second spaceport being built for SSLV launches (in Tamil Nadu)?', ['Rameswaram', 'Kulasekarapattinam (Thoothukudi)', 'Nagapattinam', 'Ennore'], 1, 'Strategically positioned for direct southward polar launches.'],
        ['Easy', 'What is the name of India’s first deep-ocean manned submersible mission?', ['Gaganyaan', 'Samudrayaan (Matsya 6000)', 'Varuna', 'Jaladut'], 1, 'Developed by NIOT, Chennai to explore 6,000 m ocean depth.'],
        ['Easy', 'Where is the headquarters of the National Institute of Ocean Technology (NIOT)?', ['Kochi', 'Chennai', 'Goa', 'Visakhapatnam'], 1, 'Located in Pallikaranai, Chennai.'],
        ['Easy', 'Which famous Tamil Nadu site was recently designated India’s largest hub for rocket propulsion testing?', ['ISRO Mahendragiri (IPRC)', 'Kodaikanal', 'Ooty', 'Hosur'], 0, 'Located in Tirunelveli district (tests cryogenic & semi-cryogenic engines).'],
        ['Medium', 'Which city in India is known as the "Chess Capital of India"?', ['Kolkata', 'Chennai', 'Mumbai', 'Hyderabad'], 1, 'Produced Viswanathan Anand, Gukesh, Praggnanandhaa, Vaishali & many GMs.'],
        ['Easy', 'What is the name of the official mascot of Chennai’s 44th Chess Olympiad (2022)?', ['Appu', 'Thambi', 'Shera', 'Mowgli'], 1, 'A traditional Tamil veshti-clad horse piece welcoming players ("Vanakkam").'],
        ['Easy', 'Which date is celebrated as International Yoga Day?', ['21 June', '5 June', '10 December', '7 April'], 0, 'Adopted by the UN General Assembly in 2014.']
      ])
    },
    {
      id: 'exp-aptitude',
      title: 'Aptitude & Mental Ability (Quick Tricks)',
      std: 'Expected',
      questions: mk('exp-aptitude', 'Most Expected — Aptitude & Reasoning', [
        ['Easy', 'What is the HCF of 12, 18, and 24?', ['3', '6', '12', '72'], 1, '6 is the largest factor dividing 12, 18, and 24. (LCM = 72).'],
        ['Easy', 'If the ratio of two numbers is 3:5 and their sum is 64, what is the larger number?', ['24', '32', '40', '48'], 2, '3x + 5x = 64 → 8x = 64 → x = 8 → 5x = 40.'],
        ['Easy', 'What is 25% of 400?', ['50', '75', '100', '125'], 2, '25% = 1/4 → 400 ÷ 4 = 100.'],
        ['Easy', 'Simple Interest on ₹2,000 at 5% per annum for 3 years is:', ['₹200', '₹250', '₹300', '₹350'], 2, 'SI = (P×R×T)/100 = (2000×5×3)/100 = ₹300.'],
        ['Easy', 'A can do a piece of work in 10 days and B in 15 days. Working together, they finish it in:', ['5 days', '6 days', '8 days', '12 days'], 1, '(10×15)/(10+15) = 150/25 = 6 days.'],
        ['Easy', 'Find the next number in the series: 2, 6, 12, 20, 30, __', ['36', '40', '42', '44'], 2, 'Differences: +4, +6, +8, +10, +12 → 30 + 12 = 42.'],
        ['Easy', 'A train 100 m long crosses a pole in 5 seconds. What is its speed in m/s?', ['10 m/s', '15 m/s', '20 m/s', '25 m/s'], 2, 'Speed = Distance/Time = 100/5 = 20 m/s (= 72 km/h).'],
        ['Easy', 'What is the area of a square whose perimeter is 40 cm?', ['40 cm²', '80 cm²', '100 cm²', '160 cm²'], 2, 'Side = 40/4 = 10 cm → Area = 10² = 100 cm².'],
        ['Easy', 'If a shirt bought for ₹500 is sold for ₹600, what is the profit percentage?', ['10%', '15%', '20%', '25%'], 2, 'Profit% = (100/500) × 100 = 20%.'],
        ['Easy', 'What is the average of the first 5 odd natural numbers (1, 3, 5, 7, 9)?', ['3', '4', '5', '6'], 2, 'Average of first n odd numbers = n = 5.'],
        ['Medium', 'Compound Interest on ₹1,000 at 10% per annum for 2 years compounded annually is:', ['₹200', '₹210', '₹220', '₹250'], 1, 'Amount = 1000 × 1.1 × 1.1 = 1210 → CI = ₹210.'],
        ['Easy', 'If 6 pens cost ₹90, what is the cost of 10 pens?', ['₹120', '₹140', '₹150', '₹180'], 2, '1 pen = ₹15 → 10 pens = ₹150.'],
        ['Easy', 'What is the LCM of 4, 6, and 8?', ['12', '18', '24', '48'], 2, '24 is the smallest number divisible by 4, 6, and 8.'],
        ['Medium', 'Two numbers have HCF = 4 and LCM = 48. If one number is 16, find the other number.', ['8', '12', '16', '24'], 1, 'Product = HCF × LCM → 16 × x = 4 × 48 → x = 12.'],
        ['Easy', 'Find the missing letter: A, C, F, J, O, __', ['T', 'U', 'V', 'W'], 1, 'Gaps: +2, +3, +4, +5, +6 → O(15) + 6 = U(21).'],
        ['Easy', 'If APPLE is coded as BQQMF, how is CAT coded?', ['DBU', 'DZU', 'CBU', 'EBV'], 0, 'Each letter shifts +1 forward: C→D, A→B, T→U.'],
        ['Easy', 'What is the volume of a cube of side 4 cm?', ['16 cm³', '48 cm³', '64 cm³', '96 cm³'], 2, 'Volume = side³ = 4³ = 64 cm³.'],
        ['Easy', 'What is 15% of 200?', ['20', '25', '30', '35'], 2, '(15/100) × 200 = 30.'],
        ['Easy', 'If 3x + 7 = 22, what is the value of x?', ['3', '4', '5', '6'], 2, '3x = 15 → x = 5.'],
        ['Medium', 'What is the probability of getting a head when tossing a fair coin once?', ['0', '1/4', '1/2', '1'], 2, '1 favourable outcome out of 2 total outcomes.'],
        ['Easy', 'Find the angle between the hour and minute hands of a clock at 3:00 PM.', ['45°', '60°', '90°', '120°'], 2, '3 hours × 30° = 90° (right angle).'],
        ['Medium', 'Convert 36 km/h into m/s.', ['5 m/s', '10 m/s', '12 m/s', '15 m/s'], 1, 'Multiply km/h by 5/18: 36 × 5/18 = 10 m/s.'],
        ['Easy', 'What is the sum of the interior angles of a triangle?', ['90°', '180°', '270°', '360°'], 1, 'For any polygon: (n−2) × 180°.'],
        ['Easy', 'If a die is rolled once, what is the probability of getting an even number?', ['1/6', '1/3', '1/2', '2/3'], 2, 'Even numbers: 2, 4, 6 → 3/6 = 1/2.'],
        ['Easy', 'What is the value of (a + b)² when a = 4 and b = 6?', ['52', '80', '100', '120'], 2, '(4 + 6)² = 10² = 100.']
      ])
    }
  ];

  window.TNPSC_QUIZZES = window.TNPSC_QUIZZES || {};
  window.TNPSC_QUIZZES.expected = {
    id: 'expected',
    title: 'Most Expected Questions (AI Exam Picks)',
    subtitle: '4 Bonus High-Yield Sub-Topics × 25 Questions = 100 Most-Expected MCQs',
    icon: '🌟',
    color: '#db2777',
    chapters,
    questions: chapters.flatMap((c) => c.questions)
  };
})();
