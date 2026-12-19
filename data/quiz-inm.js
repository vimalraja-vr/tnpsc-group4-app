// Indian National Movement (INM) — 4 Chapters × 25 Most-Wanted MCQs = 100 Questions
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
      id: 'inm-8',
      title: '8th Standard — INM',
      std: '8th',
      questions: mk('inm-8', '8th Std INM', [
        ['Easy', 'Who discovered the direct sea route from Europe to India in 1498?', ['Francisco de Almeida', 'Vasco da Gama', 'Alfonso de Albuquerque', 'Columbus'], 1, 'Vasco da Gama reached Calicut in May 1498.'],
        ['Easy', 'Where did the British East India Company set up its first factory in South India in 1611?', ['Madras', 'Masulipatnam', 'Surat', 'Calicut'], 1, 'The first English trading post in South India was at Masulipatnam (1611).'],
        ['Medium', 'Which battle of 1757 laid the foundation of British rule in Bengal?', ['Battle of Buxar', 'Battle of Plassey', 'Battle of Wandiwash', 'Battle of Panipat'], 1, 'Robert Clive defeated Siraj-ud-Daulah at Plassey on 23 June 1757.'],
        ['Medium', 'The Battle of Buxar (1764) led to the grant of Diwani rights in Bengal, Bihar & Odisha by:', ['Mir Jafar', 'Shah Alam II', 'Shuja-ud-Daulah', 'Siraj-ud-Daulah'], 1, 'Mughal Emperor Shah Alam II granted Diwani rights in 1765 (Treaty of Allahabad).'],
        ['Easy', 'Who introduced the Subsidiary Alliance system in India?', ['Lord Dalhousie', 'Lord Wellesley', 'Lord Cornwallis', 'Lord Hastings'], 1, 'Lord Wellesley introduced the Subsidiary Alliance in 1798; Hyderabad was the first state to sign.'],
        ['Easy', 'Which Governor-General introduced the Doctrine of Lapse?', ['Lord Wellesley', 'Lord Dalhousie', 'Lord Bentinck', 'Lord Curzon'], 1, 'Lord Dalhousie used the Doctrine of Lapse to annex Satara, Jhansi, and Nagpur.'],
        ['Medium', 'The Permanent Settlement (Zamindari System) of 1793 was introduced by:', ['Lord Cornwallis', 'Thomas Munro', 'Holt Mackenzie', 'Robert Clive'], 0, 'Lord Cornwallis introduced Permanent Settlement in Bengal, Bihar, and Odisha.'],
        ['Medium', 'Who introduced the Ryotwari System in Madras Presidency?', ['Lord Cornwallis', 'Sir Thomas Munro', 'Lord Dalhousie', 'Lord Canning'], 1, 'Thomas Munro introduced Ryotwari where peasants paid revenue directly to the government.'],
        ['Easy', 'The Vellore Mutiny took place in which year?', ['1799', '1801', '1806', '1857'], 2, 'Indian sepoys revolted at Vellore Fort on 10 July 1806.'],
        ['Easy', 'Who was the ruler of Sivagangai known as "Veeramangai"?', ['Rani Lakshmi Bai', 'Velu Nachiyar', 'Kuyili', 'Rani Chennamma'], 1, 'Rani Velu Nachiyar was the first Indian queen to fight and reclaim her kingdom from the British.'],
        ['Medium', 'Which Palayakkarar of Panchalankurichi was hanged at Kayathar in 1799?', ['Puli Thevar', 'Veerapandiya Kattabomman', 'Marudhu Brothers', 'Dheeran Chinnamalai'], 1, 'Veerapandiya Kattabomman was executed by Major Bannerman on 16 October 1799.'],
        ['Medium', 'The South Indian Rebellion of 1801 was led by:', ['Marudhu Brothers', 'Kattabomman', 'Puli Thevar', 'Velu Nachiyar'], 0, 'Periya Marudhu and Chinna Marudhu issued the Tiruchirappalli Proclamation (1801).'],
        ['Easy', 'Who started the first rebellion at Barrackpore in March 1857?', ['Tantia Tope', 'Nana Saheb', 'Mangal Pandey', 'Kunwar Singh'], 2, 'Mangal Pandey protested against greased cartridges on 29 March 1857.'],
        ['Medium', 'Who led the Revolt of 1857 in Jhansi?', ['Begum Hazrat Mahal', 'Rani Lakshmi Bai', 'Nana Saheb', 'Bakht Khan'], 1, 'Rani Lakshmi Bai fought bravely at Jhansi and Gwalior.'],
        ['Easy', 'Who abolished the practice of Sati in 1829?', ['Lord Dalhousie', 'Lord William Bentinck', 'Lord Ripon', 'Lord Curzon'], 1, 'Lord William Bentinck enacted the Sati Abolition Act (1829) with Raja Ram Mohan Roy’s support.'],
        ['Medium', 'The Widow Remarriage Act of 1856 was passed due to the efforts of:', ['Raja Ram Mohan Roy', 'Ishwar Chandra Vidyasagar', 'Swami Vivekananda', 'Dayananda Saraswati'], 1, 'Ishwar Chandra Vidyasagar championed widow remarriage in Bengal.'],
        ['Easy', 'Who was the first Indian woman legislator in the Madras Legislative Council (1926)?', ['Sarojini Naidu', 'Dr. Muthulakshmi Reddy', 'Annie Besant', 'Moovalur Ramamirtham'], 1, 'Dr. Muthulakshmi Reddy worked tirelessly to abolish the Devadasi system.'],
        ['Medium', 'Which battle in 1760 ended French political ambitions in India?', ['Battle of Plassey', 'Battle of Wandiwash', 'Battle of Buxar', 'Battle of Ambur'], 1, 'Sir Eyre Coote defeated Count de Lally in the Third Carnatic War at Wandiwash.'],
        ['Medium', 'The Mahalwari system was introduced mainly in:', ['Bengal', 'Madras', 'North-West Provinces & Punjab', 'Assam'], 2, 'Holt Mackenzie conceptualized the Mahalwari village-based revenue system.'],
        ['Easy', 'What was the immediate cause of the Revolt of 1857?', ['Doctrine of Lapse', 'Enfield rifle greased cartridges', 'Heavy land tax', 'Annexation of Oudh'], 1, 'Rumours that Enfield cartridges were greased with cow and pig fat triggered the mutiny.'],
        ['Medium', 'Who became the first Viceroy of India after the 1858 Queen’s Proclamation?', ['Lord Dalhousie', 'Lord Canning', 'Lord Elgin', 'Lord Lytton'], 1, 'Lord Canning served as the last Governor-General and first Viceroy of India.'],
        ['Medium', 'Who authored the Tamil text supporting the Self-Respect and women’s rights movement alongside Periyar?', ['Moovalur Ramamirtham', 'Annie Besant', 'Velu Nachiyar', 'Kuyili'], 0, 'Moovalur Ramamirtham Ammaiyar was a pioneering social reformer against the Devadasi system.'],
        ['Easy', 'Where did the Portuguese establish their Indian headquarters in 1510?', ['Calicut', 'Goa', 'Cochin', 'Surat'], 1, 'Alfonso de Albuquerque captured Goa from the Sultan of Bijapur in 1510.'],
        ['Medium', 'Which Act created the East India Company’s first Supreme Court at Calcutta (1774)?', ['Regulating Act, 1773', 'Pitt’s India Act, 1784', 'Charter Act, 1813', 'Charter Act, 1833'], 0, 'The Regulating Act of 1773 established the Supreme Court at Fort William, Calcutta.'],
        ['Medium', 'The Indigo Revolt of 1859–60 took place in which province?', ['Maharashtra', 'Bengal', 'Tamil Nadu', 'Punjab'], 1, 'Bengal peasants protested forced indigo cultivation, dramatized in Nil Darpan by Dinabandhu Mitra.']
      ])
    },
    {
      id: 'inm-10',
      title: '10th Standard — INM',
      std: '10th',
      questions: mk('inm-10', '10th Std INM', [
        ['Easy', 'Who founded the Brahmo Samaj in Calcutta in 1828?', ['Dayananda Saraswati', 'Raja Ram Mohan Roy', 'Vivekananda', 'Keshab Chandra Sen'], 1, 'Raja Ram Mohan Roy founded Brahmo Samaj to promote monotheism and social reform.'],
        ['Easy', 'Who gave the slogan "Go back to the Vedas"?', ['Swami Vivekananda', 'Swami Dayananda Saraswati', 'Sri Aurobindo', 'Bal Gangadhar Tilak'], 1, 'Dayananda Saraswati founded the Arya Samaj in 1875.'],
        ['Easy', 'Who founded the Ramakrishna Mission in 1897?', ['Ramakrishna Paramahamsa', 'Swami Vivekananda', 'Raja Ram Mohan Roy', 'Annie Besant'], 1, 'Swami Vivekananda established the Ramakrishna Mission to serve humanity.'],
        ['Medium', 'Who founded the Satya Shodhak Samaj in 1873?', ['Dr. B. R. Ambedkar', 'Jyotirao Phule', 'Gokhale', 'Ranade'], 1, 'Jyotirao Phule championed anti-caste reform and education for the oppressed.'],
        ['Medium', 'Who founded Samarasa Suddha Sanmarga Sangam at Vadalur in 1865?', ['Ayothidas Pandithar', 'Ramalinga Adigal (Vallalar)', 'Vaikunda Swamigal', 'Maraimalai Adigal'], 1, 'Vallalar also started Sathya Dharma Salai (1867) to eliminate hunger.'],
        ['Easy', 'Who started the journal "Oru Paisa Thamizhan" in 1907?', ['Periyar', 'Iyothee Thass Pandithar', 'Bharathi', 'Maraimalai Adigal'], 1, 'Iyothee Thass was a pioneer of the anti-caste movement in Tamil Nadu.'],
        ['Medium', 'Who founded the Madras Native Association in 1852?', ['Gajula Lakshminarasu Chetty', 'G. Subramania Iyer', 'P. Ananda Charlu', 'M. Veeraraghavachari'], 0, 'Madras Native Association was one of the earliest political organizations in South India.'],
        ['Easy', 'Who founded the Swadeshi Steam Navigation Company at Thoothukudi in 1906?', ['Subramania Siva', 'V. O. Chidambaram Pillai', 'V. V. S. Aiyar', 'Rajaji'], 1, 'V.O.C. is revered as "Kappalottiya Thamizhan".'],
        ['Easy', 'Who led the Vedaranyam Salt March in Tamil Nadu in 1930?', ['K. Kamaraj', 'C. Rajagopalachari', 'S. Satyamurti', 'Periyar'], 1, 'Rajaji marched from Tiruchirappalli to Vedaranyam during Civil Disobedience.'],
        ['Easy', 'Who is remembered as "Tiruppur Kumaran" (Kodi Kaatha Kumaran)?', ['O. K. S. R. Kumaraswamy', 'Subramania Siva', 'Vanchinathan', 'Tiruppur Siva'], 0, 'He died holding the banned national flag aloft in 1932.'],
        ['Medium', 'Who founded the Home Rule League in Madras in September 1916?', ['Bal Gangadhar Tilak', 'Annie Besant', 'Sarojini Naidu', 'C. R. Das'], 1, 'Annie Besant popularized Home Rule through New India and Commonweal.'],
        ['Medium', 'Which revolutionary shot dead District Collector Robert Ashe at Maniyachi Junction (1911)?', ['V. V. S. Aiyar', 'Vanchinathan', 'Madan Lal Dhingra', 'Bhagat Singh'], 1, 'Vanchinathan was a member of the Bharata Matha Society.'],
        ['Easy', 'Who founded the "Self-Respect Movement" in 1925?', ['C. N. Annadurai', 'E. V. Ramasamy (Periyar)', 'K. Kamaraj', 'T. M. Nair'], 1, 'Periyar promoted rationalism, social equality, and women’s empowerment.'],
        ['Medium', 'Who founded the Tamil journal "Kudi Arasu" in 1925?', ['Periyar E. V. R.', 'Singaravelar', 'Bharathi', 'Thiru Vi Ka'], 0, 'Kudi Arasu became the official voice of the Self-Respect Movement.'],
        ['Easy', 'Who was the founder of the South Indian Liberal Federation (Justice Party) in 1916?', ['Natesanar, T. M. Nair & Theagaraya Chetty', 'Periyar & Anna', 'Rajaji & Kamaraj', 'V.O.C. & Bharathi'], 0, 'It was formed to represent non-Brahmin communities in Madras Presidency.'],
        ['Medium', 'Who pioneered the Pure Tamil Movement (Tanittamil Iyakkam)?', ['Maraimalai Adigal', 'Bharathidasan', 'Bharathi', 'Periyar'], 0, 'Maraimalai Adigal promoted Tamil linguistic purity.'],
        ['Easy', 'Who was the first Indian to celebrate May Day (Labour Day) in India at Madras in 1923?', ['M. Singaravelar', 'V. O. C.', 'K. Kamaraj', 'C. N. Annadurai'], 0, 'M. Singaravelar founded the Labour Kisan Party of Hindustan.'],
        ['Medium', 'The Aligarh Movement was spearheaded by:', ['Sir Syed Ahmad Khan', 'Maulana Azad', 'Muhammad Ali Jinnah', 'Badruddin Tyabji'], 0, 'Sir Syed Ahmad Khan founded the MAO College at Aligarh in 1875.'],
        ['Easy', 'Which famous poet wrote "India" weekly and inspired Tamil nationalism?', ['Subramania Bharati', 'Bharathidasan', 'Kavimani', 'Namakkal Kavignar'], 0, 'Mahakavi Bharati wrote fiery nationalist songs and edited India.'],
        ['Medium', 'Who founded the Vaikom Satyagraha temple-entry movement support in Tamil Nadu and earned the title "Vaikom Veerar"?', ['K. Kamaraj', 'Periyar E. V. R.', 'Rajaji', 'V. O. C.'], 1, 'Periyar led the agitation in Travancore for oppressed communities’ right to use temple roads.'],
        ['Medium', 'Who started the journal "New India" and "Commonweal"?', ['Sarojini Naidu', 'Annie Besant', 'Sister Nivedita', 'Vijayalakshmi Pandit'], 1, 'Annie Besant used these newspapers to spread Home Rule ideas.'],
        ['Easy', 'The Chauri Chaura incident (February 1922) led Gandhi to suspend which movement?', ['Civil Disobedience', 'Non-Cooperation Movement', 'Quit India', 'Swadeshi'], 1, 'A violent mob burned a police station in Gorakhpur district, UP.'],
        ['Medium', 'Which pact signed in 1916 united the INC and the Muslim League?', ['Poona Pact', 'Lucknow Pact', 'Gandhi-Irwin Pact', 'Simla Agreement'], 1, 'The Lucknow Pact also reunited Moderates and Extremists inside the INC.'],
        ['Hard', 'Who led the famous "Neil Statue Satyagraha" in Madras in 1927?', ['S. N. Somayajulu', 'K. Kamaraj', 'V. O. C.', 'Rajaji'], 0, 'Satyagrahis demanded removal of the statue of British Colonel James Neil.'],
        ['Easy', 'The Madras Mahajana Sabha was established in which year?', ['1852', '1884', '1885', '1905'], 1, 'Established in May 1884 by M. Veeraraghavachari, P. Anandacharlu, and P. Rangiah Naidu.']
      ])
    },
    {
      id: 'inm-11',
      title: '11th Standard — INM',
      std: '11th',
      questions: mk('inm-11', '11th Std INM', [
        ['Medium', 'Who described the Revolt of 1857 as the "First War of Indian Independence"?', ['R. C. Majumdar', 'V. D. Savarkar', 'S. N. Sen', 'Karl Marx'], 1, 'V. D. Savarkar titled his 1909 book "The Indian War of Independence of 1857".'],
        ['Easy', 'The Ilbert Bill controversy (1883) occurred during the viceroyalty of:', ['Lord Lytton', 'Lord Ripon', 'Lord Curzon', 'Lord Dufferin'], 1, 'Lord Ripon sought to allow Indian magistrates to try European British subjects.'],
        ['Medium', 'Who introduced the Vernacular Press Act of 1878?', ['Lord Lytton', 'Lord Ripon', 'Lord Canning', 'Lord Mayo'], 0, 'Known as the "Gagging Act", it was repealed later by Lord Ripon (1882).'],
        ['Easy', 'The Indian National Congress was founded in 1885 by:', ['A. O. Hume', 'Dadabhai Naoroji', 'W. C. Bonnerjee', 'Gokhale'], 0, 'Allan Octavian Hume, a retired British civil servant, helped found the INC.'],
        ['Easy', 'Who presided over the first INC session in Bombay (1885)?', ['A. O. Hume', 'W. C. Bonnerjee', 'Dadabhai Naoroji', 'Surendranath Banerjee'], 1, 'W. C. Bonnerjee chaired the first session attended by 72 delegates.'],
        ['Medium', 'Who propounded the "Drain of Wealth" theory?', ['R. C. Dutt', 'Dadabhai Naoroji', 'M. G. Ranade', 'Gokhale'], 1, 'Presented in "Poverty and Un-British Rule in India".'],
        ['Easy', 'Who is called the "Grand Old Man of India"?', ['Bal Gangadhar Tilak', 'Dadabhai Naoroji', 'Gokhale', 'Gandhi'], 1, 'Dadabhai Naoroji was the first Indian elected to the British House of Commons.'],
        ['Medium', 'In which year did the Surat Split between Moderates and Extremists occur?', ['1905', '1906', '1907', '1916'], 2, 'The INC split during the 1907 Surat Session presided over by Rash Behari Ghosh.'],
        ['Easy', 'Who gave the famous slogan "Swaraj is my birthright and I shall have it"?', ['Bipin Chandra Pal', 'Lala Lajpat Rai', 'Bal Gangadhar Tilak', 'Aurobindo Ghosh'], 2, 'Tilak mobilized the masses via Kesari, Maratha, Ganapati & Shivaji festivals.'],
        ['Medium', 'The Partition of Bengal (1905) was annulled in which year?', ['1909', '1911', '1914', '1916'], 1, 'Announced by King George V at the Delhi Durbar in December 1911.'],
        ['Medium', 'Which Act introduced separate electorates for Muslims for the first time?', ['Indian Councils Act, 1909', 'GoI Act, 1919', 'GoI Act, 1935', 'Charter Act, 1853'], 0, 'The Morley-Minto Reforms (1909) introduced communal representation.'],
        ['Easy', 'Who founded the Ghadar Party in San Francisco in 1913?', ['Lala Hardayal', 'Bhagat Singh', 'Netaji', 'V. D. Savarkar'], 0, 'The Ghadar movement aimed at armed rebellion against British rule.'],
        ['Medium', 'Who was known as "Lion of Punjab" (Punjab Kesari)?', ['Bhagat Singh', 'Lala Lajpat Rai', 'Udham Singh', 'Kartar Singh'], 1, 'He was fatally injured during the anti-Simon Commission protest in 1928.'],
        ['Medium', 'Who founded the Servants of India Society in 1905?', ['Bal Gangadhar Tilak', 'Gopal Krishna Gokhale', 'M. G. Ranade', 'Annie Besant'], 1, 'Gokhale was Mahatma Gandhi’s political guru.'],
        ['Easy', 'Which trio was popularly known as "Lal-Bal-Pal"?', ['Lala Lajpat Rai, Bal Gangadhar Tilak, Bipin Chandra Pal', 'Lala, Bose, Patel', 'Lal, Bharati, Pal', 'Lajpat, Bannerjee, Pal'], 0, 'They led the assertive/extremist nationalist phase.'],
        ['Medium', 'Who started the newspaper "Bengalee" and founded the Indian Association (1876)?', ['Surendranath Banerjee', 'W. C. Bonnerjee', 'C. R. Das', 'Motilal Nehru'], 0, 'Indian Association was a key precursor to the INC.'],
        ['Hard', 'Which British Prime Minister announced the Communal Award in August 1932?', ['Winston Churchill', 'Ramsay MacDonald', 'Clement Attlee', 'Stanley Baldwin'], 1, 'The Communal Award led to Gandhi’s fast and the Poona Pact with Ambedkar.'],
        ['Medium', 'The Poona Pact (September 1932) was signed between:', ['Gandhi and Jinnah', 'Gandhi and Dr. B. R. Ambedkar', 'Nehru and Patel', 'Congress and British'], 1, 'It replaced separate electorates for depressed classes with reserved seats in joint electorates.'],
        ['Easy', 'Who founded the "Hindu" newspaper in Madras in 1878?', ['G. Subramania Iyer', 'Annie Besant', 'Rajaji', 'V. O. C.'], 0, 'Started with M. Veeraraghavachari and friends as a weekly.'],
        ['Medium', 'The Indian National Congress session of 1887 at Madras was presided over by the first Muslim President:', ['Maulana Azad', 'Badruddin Tyabji', 'Syed Ahmad Khan', 'M. A. Ansari'], 1, 'Badruddin Tyabji presided over the 3rd INC session in Madras.'],
        ['Medium', 'Who was the first woman President of the Indian National Congress (1917)?', ['Sarojini Naidu', 'Annie Besant', 'Nellie Sengupta', 'Indira Gandhi'], 1, 'Annie Besant presided in 1917; Sarojini Naidu was the first Indian woman President (1925).'],
        ['Hard', 'Who wrote "Anandamath", which contains India’s National Song "Vande Mataram"?', ['Rabindranath Tagore', 'Bankim Chandra Chatterjee', 'Aurobindo Ghosh', 'Subramania Bharati'], 1, 'Vande Mataram was first sung at the 1896 INC session in Calcutta.'],
        ['Easy', 'In which year was the capital of British India shifted from Calcutta to Delhi?', ['1905', '1911', '1919', '1935'], 1, 'Shifted following the 1911 Delhi Durbar.'],
        ['Medium', 'Who established the "Abhinav Bharat" secret revolutionary society?', ['Bhagat Singh', 'V. D. Savarkar', 'Chandrashekhar Azad', 'Rash Behari Bose'], 1, 'Formed in 1904 out of Mitra Mela.'],
        ['Easy', 'Lord Curzon passed the Indian Universities Act in which year?', ['1902', '1904', '1905', '1909'], 1, 'The Act increased government control over universities.']
      ])
    },
    {
      id: 'inm-12',
      title: '12th Standard — INM',
      std: '12th',
      questions: mk('inm-12', '12th Std INM', [
        ['Easy', 'What was Mahatma Gandhi’s first Satyagraha in India (1917)?', ['Kheda', 'Champaran', 'Ahmedabad', 'Rowlatt'], 1, 'Against the tinkathia indigo system in Bihar.'],
        ['Easy', 'The Jallianwala Bagh massacre occurred on:', ['13 April 1919', '6 April 1919', '13 April 1920', '5 Feb 1922'], 0, 'Brigadier-General Dyer fired on unarmed civilians on Baisakhi day.'],
        ['Medium', 'Who renounced his British Knighthood in protest against the Jallianwala Bagh massacre?', ['Gandhi', 'Rabindranath Tagore', 'Motilal Nehru', 'C. R. Das'], 1, 'Tagore returned his Knighthood in May 1919.'],
        ['Easy', 'The Rowlatt Act (1919) was popularly called the:', ['Black Act', 'White Act', 'Press Act', 'Sedition Bill'], 0, 'It allowed detention without trial for up to two years.'],
        ['Medium', 'Who formed the Swaraj Party in January 1923?', ['Nehru & Bose', 'C. R. Das & Motilal Nehru', 'Gandhi & Patel', 'Tilak & Annie Besant'], 1, 'They sought to enter legislative councils to oppose British policies from within.'],
        ['Easy', 'Why did Indians boycott the Simon Commission (1928)?', ['It supported Partition', 'It had no Indian member', 'It increased taxes', 'It banned INC'], 1, 'All 7 members of the commission were British ("Simon Go Back").'],
        ['Easy', 'At which 1929 session did the INC adopt the "Purna Swaraj" resolution?', ['Calcutta', 'Lahore', 'Karachi', 'Haripura'], 1, 'Chaired by Jawaharlal Nehru on the banks of the Ravi river.'],
        ['Easy', 'Gandhi began the historic Dandi Salt March on:', ['12 March 1930', '6 April 1930', '26 January 1930', '8 August 1942'], 0, 'Covered 240 miles from Sabarmati Ashram to Dandi in 24 days.'],
        ['Medium', 'The Gandhi–Irwin Pact was signed in March of which year?', ['1930', '1931', '1932', '1935'], 1, 'Enabled Gandhi to attend the Second Round Table Conference in London.'],
        ['Easy', 'Who threw smoke bombs in the Central Legislative Assembly in 1929 with Batukeshwar Dutt?', ['Chandrashekhar Azad', 'Bhagat Singh', 'Rajguru', 'Sukhdev'], 1, 'Their aim was "to make the deaf hear", not to kill anyone.'],
        ['Medium', 'Which Act provided for Provincial Autonomy and a Federal Court?', ['GoI Act, 1909', 'GoI Act, 1919', 'GoI Act, 1935', 'Independence Act, 1947'], 2, 'The GoI Act 1935 became the structural basis for much of India’s Constitution.'],
        ['Easy', 'During which movement in 1942 did Gandhi give the call "Do or Die"?', ['Non-Cooperation', 'Civil Disobedience', 'Quit India Movement', 'Khilafat'], 2, 'Launched on 8 August 1942 at Gowalia Tank Maidan, Bombay.'],
        ['Easy', 'Who reorganized the Indian National Army (INA) in 1943 and founded Azad Hind Government?', ['Rash Behari Bose', 'Subhas Chandra Bose', 'Mohan Singh', 'Bhagat Singh'], 1, 'Netaji gave the slogans "Delhi Chalo" and "Jai Hind".'],
        ['Medium', 'Who led the Rani of Jhansi Regiment of the INA?', ['Annie Besant', 'Captain Lakshmi Sahgal', 'Sarojini Naidu', 'Aruna Asaf Ali'], 1, 'Dr. Lakshmi Sahgal (Swaminathan) was from Tamil Nadu.'],
        ['Medium', 'Who headed the Cripps Mission sent to India in 1942?', ['Lord Linlithgow', 'Sir Stafford Cripps', 'Pethick-Lawrence', 'A. V. Alexander'], 1, 'Gandhi described its proposals as a "post-dated cheque on a failing bank".'],
        ['Medium', 'Which mission proposed the three-tier Cabinet Plan and Constituent Assembly in 1946?', ['Simon Commission', 'Cripps Mission', 'Cabinet Mission', 'Wavell Plan'], 2, 'Consisted of Pethick-Lawrence, Stafford Cripps, and A. V. Alexander.'],
        ['Easy', 'Who was the first Indian Governor-General of independent India?', ['Lord Mountbatten', 'Dr. Rajendra Prasad', 'C. Rajagopalachari', 'Jawaharlal Nehru'], 2, 'Rajaji served from June 1948 to January 1950.'],
        ['Medium', 'Who was the "Iron Man of India" responsible for integrating 562 princely states?', ['Jawaharlal Nehru', 'Sardar Vallabhbhai Patel', 'V. P. Menon', 'B. R. Ambedkar'], 1, 'Patel unified the princely states into the Indian Union.'],
        ['Medium', 'In which year did the Royal Indian Navy (RIN) Mutiny take place?', ['1942', '1945', '1946', '1947'], 2, 'Started aboard HMIS Talwar in Bombay in February 1946.'],
        ['Easy', 'Who designed the boundary line between India and Pakistan during Partition (1947)?', ['Lord Mountbatten', 'Sir Cyril Radcliffe', 'Sir Stafford Cripps', 'Lord Wavell'], 1, 'The Radcliffe Line was drawn in August 1947.'],
        ['Medium', 'Who founded the "Forward Bloc" in 1939 after resigning from the INC Presidency?', ['Jawaharlal Nehru', 'Subhas Chandra Bose', 'Jayaprakash Narayan', 'M. N. Roy'], 1, 'Formed in May 1939 within the INC framework.'],
        ['Medium', 'The Khilafat Movement was led by the Ali Brothers:', ['Muhammad Ali & Shaukat Ali', 'Liaquat Ali & Jinnah', 'Syed & Azad', 'Iqbal & Rahmat'], 0, 'Gandhi supported Khilafat to forge Hindu-Muslim unity.'],
        ['Hard', 'Which pact led to the August 1947 Mountbatten Plan date for Indian Independence?', ['3rd June Plan (1947)', '15th May Plan', 'Simla Plan', 'Delhi Plan'], 0, 'Announced on 3 June 1947 by Lord Mountbatten.'],
        ['Easy', 'Who composed the song "Sare Jahan Se Accha"?', ['Rabindranath Tagore', 'Muhammad Iqbal', 'Bankim Chandra', 'Josh Malihabadi'], 1, 'Written in Urdu by Allama Iqbal in 1904.'],
        ['Easy', 'On which date did the Indian Independence Act, 1947 receive Royal Assent?', ['3 June 1947', '18 July 1947', '14 August 1947', '15 August 1947'], 1, 'Royal Assent was granted on 18 July 1947.']
      ])
    }
  ];

  window.TNPSC_QUIZZES = window.TNPSC_QUIZZES || {};
  window.TNPSC_QUIZZES.inm = {
    id: 'inm',
    title: 'Indian National Movement (INM)',
    subtitle: '4 Class Chapters × 25 Most-Wanted MCQs = 100 Questions',
    icon: '🇮🇳',
    color: '#ea580c',
    chapters,
    questions: chapters.flatMap((c) => c.questions)
  };
})();
