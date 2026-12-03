/**
 * MY GAME CENTRE - QUIZ GAME (CYBER TRIVIA CHALLENGE)
 * QUESTION BANK & DATA VALIDATION MODULE
 * 
 * Categories (800 total questions across 6 categories):
 * - General Knowledge (50 questions: 17 Easy, 17 Medium, 16 Hard)
 * - Science (50 questions: 17 Easy, 17 Medium, 16 Hard)
 * - Technology (50 questions: 17 Easy, 17 Medium, 16 Hard)
 * - Computer Programming (50 questions: 17 Easy, 17 Medium, 16 Hard)
 * - Sports (550 questions: 184 Easy, 184 Medium, 182 Hard; 540 Cricket, 10 Other Sports)
 * - Mathematics (50 questions: 17 Easy, 17 Medium, 16 Hard)
 * Total: Exactly 800 questions. All 6 categories complete.
 */

(function () {
    'use strict';

    const GENERAL_KNOWLEDGE_QUESTIONS = [
        // ====================================================================
        // EASY QUESTIONS (17)
        // ====================================================================
        {
            id: 'gk_easy_01',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which planet in our solar system is widely known as the Red Planet?',
            options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
            answer: 1,
            explanation: 'Mars appears reddish in the night sky due to the high concentration of iron oxide (rust) covering its surface rocks and dust.'
        },
        {
            id: 'gk_easy_02',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'What is the largest ocean on Earth by total surface area?',
            options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
            answer: 3,
            explanation: 'The Pacific Ocean covers more than 60 million square miles, spanning over 30% of the entire surface area of Earth.'
        },
        {
            id: 'gk_easy_03',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which country is home to the ancient Great Pyramid of Giza?',
            options: ['Greece', 'Egypt', 'Mexico', 'Peru'],
            answer: 1,
            explanation: 'The Great Pyramid of Giza was built in northern Egypt during the Fourth Dynasty for the Pharaoh Khufu.'
        },
        {
            id: 'gk_easy_04',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'What is the capital city of France?',
            options: ['Berlin', 'Madrid', 'Rome', 'Paris'],
            answer: 3,
            explanation: 'Paris has served as the capital and primary cultural, political, and economic center of France for centuries.'
        },
        {
            id: 'gk_easy_05',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'How many continents are there on Earth according to the standard seven-continent geographical model?',
            options: ['5', '6', '7', '8'],
            answer: 2,
            explanation: 'The seven traditional continents are Asia, Africa, North America, South America, Antarctica, Europe, and Australia.'
        },
        {
            id: 'gk_easy_06',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which is the tallest living land animal in the world?',
            options: ['African Elephant', 'Giraffe', 'Hippopotamus', 'Ostrich'],
            answer: 1,
            explanation: 'Adult male giraffes can grow up to 19 feet (5.8 meters) tall, making them the tallest living land mammals.'
        },
        {
            id: 'gk_easy_07',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'What is the official currency used across Japan?',
            options: ['Yuan', 'Won', 'Yen', 'Baht'],
            answer: 2,
            explanation: 'The Japanese yen (JPY, ¥) was officially adopted by the Meiji government in 1871 and remains Japan\'s national currency.'
        },
        {
            id: 'gk_easy_08',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which celebrated Renaissance polymath and artist painted the Mona Lisa?',
            options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Claude Monet'],
            answer: 2,
            explanation: 'Leonardo da Vinci began painting the world-famous Mona Lisa portrait in Florence during the early 16th century.'
        },
        {
            id: 'gk_easy_09',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which is traditionally regarded as the longest river in the world by consensus geographical convention?',
            options: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'],
            answer: 1,
            explanation: 'The Nile River in northeastern Africa flows approximately 6,650 kilometers (4,132 miles) into the Mediterranean Sea.'
        },
        {
            id: 'gk_easy_10',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which organ in the human body is primarily responsible for pumping blood throughout the circulatory system?',
            options: ['Brain', 'Lungs', 'Liver', 'Heart'],
            answer: 3,
            explanation: 'The muscular human heart beats rhythmically to continuously circulate oxygenated and deoxygenated blood.'
        },
        {
            id: 'gk_easy_11',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'What is the capital city of Japan?',
            options: ['Kyoto', 'Osaka', 'Tokyo', 'Sapporo'],
            answer: 2,
            explanation: 'Tokyo (formerly Edo) became the official imperial capital and seat of the Emperor of Japan in 1868.'
        },
        {
            id: 'gk_easy_12',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which animal appears alongside the emu on the official Commonwealth Coat of Arms of Australia?',
            options: ['Koala', 'Kangaroo', 'Platypus', 'Wombat'],
            answer: 1,
            explanation: 'The red kangaroo and emu serve as the animal supporters of the shield on Australia\'s official coat of arms.'
        },
        {
            id: 'gk_easy_13',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'In which European city can you visit the ancient Colosseum amphitheatre?',
            options: ['Athens', 'Rome', 'Florence', 'Venice'],
            answer: 1,
            explanation: 'The Colosseum was completed in Rome in 80 AD under the Roman Flavian emperors Vespasian and Titus.'
        },
        {
            id: 'gk_easy_14',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'What is the boiling point of pure liquid water at standard sea-level atmospheric pressure?',
            options: ['50°C', '90°C', '100°C', '120°C'],
            answer: 2,
            explanation: 'Pure liquid water boils at exactly 100 degrees Celsius (212 degrees Fahrenheit) at 1 standard atmosphere of pressure.'
        },
        {
            id: 'gk_easy_15',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which country possesses the largest total land area of any nation in the world?',
            options: ['Canada', 'China', 'United States', 'Russia'],
            answer: 3,
            explanation: 'Russia spans over 17 million square kilometers across Eastern Europe and Northern Asia, making it the largest nation by land area.'
        },
        {
            id: 'gk_easy_16',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'Which bird is universally recognized as incapable of flight but renowned for agile underwater swimming?',
            options: ['Penguin', 'Falcon', 'Pelican', 'Seagull'],
            answer: 0,
            explanation: 'Penguins possess flipper-like wings and streamlined bodies optimized for diving and swimming rather than aerial flight.'
        },
        {
            id: 'gk_easy_17',
            category: 'General Knowledge',
            difficulty: 'easy',
            question: 'What color is produced when blue and yellow pigments are mixed together in traditional subtractive color theory?',
            options: ['Purple', 'Green', 'Orange', 'Brown'],
            answer: 1,
            explanation: 'In subtractive color mixing with pigments, yellow absorbs blue light and blue absorbs red light, reflecting green.'
        },

        // ====================================================================
        // MEDIUM QUESTIONS (17)
        // ====================================================================
        {
            id: 'gk_med_01',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'What is the purpose-built federal capital city of Australia?',
            options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
            answer: 2,
            explanation: 'Canberra was chosen as the compromise site for Australia\'s federal capital city between rivals Sydney and Melbourne in 1908.'
        },
        {
            id: 'gk_med_02',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'In which year did Apollo 11 astronauts first land and walk on the lunar surface of the Moon?',
            options: ['1965', '1969', '1972', '1975'],
            answer: 1,
            explanation: 'Neil Armstrong and Buzz Aldrin stepped onto the Moon on July 20, 1969, during NASA\'s Apollo 11 mission.'
        },
        {
            id: 'gk_med_03',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which artificial waterway connects the Mediterranean Sea directly to the Red Sea?',
            options: ['Panama Canal', 'Suez Canal', 'Kiel Canal', 'Corinth Canal'],
            answer: 1,
            explanation: 'Opened in Egypt in 1869, the Suez Canal enables ships to travel between Europe and Asia without navigating around Africa.'
        },
        {
            id: 'gk_med_04',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which author wrote the seminal 1949 dystopian novel "Nineteen Eighty-Four"?',
            options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'Arthur C. Clarke'],
            answer: 1,
            explanation: 'George Orwell (the pen name of Eric Arthur Blair) wrote "Nineteen Eighty-Four", introducing Big Brother and Thought Police.'
        },
        {
            id: 'gk_med_05',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which mountain rises to the highest elevation above sea level on planet Earth?',
            options: ['K2', 'Mount Kilimanjaro', 'Mount Everest', 'Denali'],
            answer: 2,
            explanation: 'Mount Everest in the Himalayan range stands at an officially recognized peak elevation of 8,848.86 meters (29,031.7 feet).'
        },
        {
            id: 'gk_med_06',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'What is the official sovereign currency of Brazil?',
            options: ['Peso', 'Real', 'Sol', 'Bolívar'],
            answer: 1,
            explanation: 'The Brazilian real (sign: R$, code: BRL) was introduced in 1994 as part of Brazil\'s monetary reform program.'
        },
        {
            id: 'gk_med_07',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which narrow strait separates the continents of Asia and North America at their closest point?',
            options: ['Strait of Gibraltar', 'Bering Strait', 'Strait of Malacca', 'Bosporus Strait'],
            answer: 1,
            explanation: 'The Bering Strait connects the Arctic Chukchi Sea to the Bering Sea, separating easternmost Russia from Alaska.'
        },
        {
            id: 'gk_med_08',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which European nation gifted the Statue of Liberty to the United States in the late 19th century?',
            options: ['United Kingdom', 'France', 'Spain', 'Italy'],
            answer: 1,
            explanation: 'France gifted the Statue of Liberty, designed by Frédéric-Auguste Bartholdi, to commemorate the Franco-American alliance.'
        },
        {
            id: 'gk_med_09',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'What is the largest desert in the world by total surface area, taking polar regions into account?',
            options: ['Sahara Desert', 'Arabian Desert', 'Antarctic Desert', 'Gobi Desert'],
            answer: 2,
            explanation: 'Deserts are defined by meager annual precipitation; the Antarctic Polar Desert covers approximately 14.2 million square kilometers.'
        },
        {
            id: 'gk_med_10',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which European sovereign country comprises the four constituent nations of England, Scotland, Wales, and Northern Ireland?',
            options: ['Great Britain', 'United Kingdom', 'British Commonwealth', 'Scandinavian Union'],
            answer: 1,
            explanation: 'The United Kingdom of Great Britain and Northern Ireland is a unitary sovereign state consisting of those four constituent nations.'
        },
        {
            id: 'gk_med_11',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'What is the national capital city of Canada?',
            options: ['Toronto', 'Montreal', 'Vancouver', 'Ottawa'],
            answer: 3,
            explanation: 'Queen Victoria designated Ottawa as the national capital of the Province of Canada in 1857, which was reaffirmed in 1867.'
        },
        {
            id: 'gk_med_12',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which English playwright and poet authored "Romeo and Juliet", "Hamlet", and "Macbeth"?',
            options: ['Christopher Marlowe', 'William Shakespeare', 'Ben Jonson', 'John Milton'],
            answer: 1,
            explanation: 'William Shakespeare wrote these world-renowned masterworks of dramatic literature during the Elizabethan and Jacobean eras.'
        },
        {
            id: 'gk_med_13',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which sovereign nation spans the most distinct time zones when including all of its overseas departments and territories?',
            options: ['Russia', 'United States', 'France', 'China'],
            answer: 2,
            explanation: 'Due to its widely dispersed overseas collectivities and islands across three oceans, France encompasses 12 time zones.'
        },
        {
            id: 'gk_med_14',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'What was the major historic name of the city of Istanbul prior to its official renaming in 1930?',
            options: ['Antioch', 'Constantinople', 'Alexandria', 'Babylon'],
            answer: 1,
            explanation: 'The city was founded as Byzantium, renamed Constantinople by Emperor Constantine in 330 AD, and officially became Istanbul in 1930.'
        },
        {
            id: 'gk_med_15',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Which narrow sea borders Egypt, Saudi Arabia, Sudan, Eritrea, and Yemen?',
            options: ['Mediterranean Sea', 'Red Sea', 'Black Sea', 'Caspian Sea'],
            answer: 1,
            explanation: 'The Red Sea is an inlet of the Indian Ocean positioned between Northeast Africa and the Arabian Peninsula.'
        },
        {
            id: 'gk_med_16',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'Who was the first woman in history to be awarded a prestigious Nobel Prize?',
            options: ['Rosalind Franklin', 'Marie Curie', 'Ada Lovelace', 'Dorothy Hodgkin'],
            answer: 1,
            explanation: 'Marie Curie won the Nobel Prize in Physics in 1903 (with Pierre Curie and Henri Becquerel) and later won Chemistry in 1911.'
        },
        {
            id: 'gk_med_17',
            category: 'General Knowledge',
            difficulty: 'medium',
            question: 'What is the name of the deepest surveyed oceanic depression on Earth, located in the southern Mariana Trench?',
            options: ['Java Trench', 'Puerto Rico Trench', 'Challenger Deep', 'Milwaukee Deep'],
            answer: 2,
            explanation: 'Challenger Deep descends to approximately 10,928 meters (nearly 36,000 feet) beneath the western Pacific Ocean surface.'
        },

        // ====================================================================
        // HARD QUESTIONS (16)
        // ====================================================================
        {
            id: 'gk_hard_01',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which East African nation was historically referred to by Europeans as Abyssinia until the 20th century?',
            options: ['Eritrea', 'Ethiopia', 'Somalia', 'Djibouti'],
            answer: 1,
            explanation: 'Ethiopia was historically called Abyssinia in European records, derived from the Arabic name Habashat.'
        },
        {
            id: 'gk_hard_02',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which independent sovereign kingdom forms an enclave completely surrounded by the single territory of South Africa?',
            options: ['Eswatini', 'Botswana', 'Lesotho', 'Namibia'],
            answer: 2,
            explanation: 'The Kingdom of Lesotho is an independent enclave country completely encircled by the borders of South Africa.'
        },
        {
            id: 'gk_hard_03',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'What is the capital city of Kazakhstan, which was officially renamed Nur-Sultan from 2019 until its restoration in 2022?',
            options: ['Almaty', 'Astana', 'Shymkent', 'Aktobe'],
            answer: 1,
            explanation: 'The capital of Kazakhstan was named Astana in 1998, renamed Nur-Sultan in 2019, and restored back to Astana in September 2022.'
        },
        {
            id: 'gk_hard_04',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which pre-Columbian civilization constructed the mountain citadel of Machu Picchu in the Peruvian Andes?',
            options: ['Aztec', 'Maya', 'Inca', 'Olmec'],
            answer: 2,
            explanation: 'Machu Picchu was constructed around 1450 AD at the height of the Inca Empire under Emperor Pachacuti.'
        },
        {
            id: 'gk_hard_05',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'What is the smallest internationally recognized independent sovereign state on Earth by both area and population?',
            options: ['Monaco', 'San Marino', 'Nauru', 'Vatican City'],
            answer: 3,
            explanation: 'Vatican City is an independent city-state enclave within Rome covering an area of only 0.49 square kilometers (about 121 acres).'
        },
        {
            id: 'gk_hard_06',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which landmark peace treaty concluded in 1648 brought an end to the Thirty Years\' War and established modern state sovereignty?',
            options: ['Peace of Utrecht', 'Peace of Westphalia', 'Treaty of Versailles', 'Treaty of Tordesillas'],
            answer: 1,
            explanation: 'The Peace of Westphalia established the principle of Westphalian sovereignty, recognizing each state\'s domestic jurisdiction.'
        },
        {
            id: 'gk_hard_07',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which is the largest island located within the Mediterranean Sea by total surface area?',
            options: ['Corsica', 'Sardinia', 'Sicily', 'Cyprus'],
            answer: 2,
            explanation: 'Sicily spans an area of approximately 25,711 square kilometers, making it the largest island in the Mediterranean Basin.'
        },
        {
            id: 'gk_hard_08',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which Carthaginian military commander led war elephants across the Alps into northern Italy during the Second Punic War?',
            options: ['Hamilcar Barca', 'Hannibal Barca', 'Hasdrubal', 'Scipio Africanus'],
            answer: 1,
            explanation: 'Hannibal Barca famously crossed the Alps in 218 BC, leading Carthaginian armies and elephants against the Roman Republic.'
        },
        {
            id: 'gk_hard_09',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which sovereign Himalayan country has the highest average national elevation above sea level in the world?',
            options: ['Nepal', 'Bhutan', 'Bolivia', 'Tajikistan'],
            answer: 1,
            explanation: 'Bhutan holds the highest mean elevation in the world at approximately 3,280 meters (10,760 feet) above sea level.'
        },
        {
            id: 'gk_hard_10',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'In which year did the catastrophic nuclear power plant accident take place at Reactor No. 4 in Chernobyl?',
            options: ['1984', '1986', '1989', '1991'],
            answer: 1,
            explanation: 'The Chernobyl disaster occurred on April 26, 1986, near the city of Pripyat in the Ukrainian Soviet Socialist Republic.'
        },
        {
            id: 'gk_hard_11',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which 1215 royal charter granted by King John of England at Runnymede first established that even the monarch is bound by the rule of law?',
            options: ['Domesday Book', 'Magna Carta', 'Habeas Corpus Act', 'English Bill of Rights'],
            answer: 1,
            explanation: 'Magna Carta Libertatum ("Great Charter of Freedoms") was agreed to in 1215, laying a constitutional foundation for civil liberties.'
        },
        {
            id: 'gk_hard_12',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'What is the official capital city of New Zealand, which succeeded Auckland as capital in 1865?',
            options: ['Auckland', 'Christchurch', 'Wellington', 'Queenstown'],
            answer: 2,
            explanation: 'Wellington became the capital of New Zealand in 1865 because of its centralized harbor position connecting the North and South Islands.'
        },
        {
            id: 'gk_hard_13',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which landlocked body of water is geographically classified as the largest inland lake or sea on Earth by surface area?',
            options: ['Black Sea', 'Caspian Sea', 'Baltic Sea', 'Aral Sea'],
            answer: 1,
            explanation: 'The endorheic Caspian Sea covers approximately 371,000 square kilometers, making it Earth\'s largest inland body of water.'
        },
        {
            id: 'gk_hard_14',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Angel Falls, the world\'s tallest uninterrupted waterfall at 979 meters, is situated in which South American nation?',
            options: ['Colombia', 'Brazil', 'Venezuela', 'Guyana'],
            answer: 2,
            explanation: 'Angel Falls (Kerepakupai Merú) cascades from the Auyán-tepui mountain in Canaima National Park, Venezuela.'
        },
        {
            id: 'gk_hard_15',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'Which Portuguese navigator led the first European maritime expedition to sail directly to India around the Cape of Good Hope in 1498?',
            options: ['Christopher Columbus', 'Ferdinand Magellan', 'Vasco da Gama', 'Bartolomeu Dias'],
            answer: 2,
            explanation: 'Vasco da Gama reached Calicut (Kozhikode) on the Malabar Coast of India in May 1498, linking Europe and Asia by sea.'
        },
        {
            id: 'gk_hard_16',
            category: 'General Knowledge',
            difficulty: 'hard',
            question: 'What is the official legal tender currency of the Swiss Confederation (Switzerland)?',
            options: ['Euro', 'Swiss Franc', 'Swiss Mark', 'Krone'],
            answer: 1,
            explanation: 'The Swiss franc (CHF) is the official currency of Switzerland and Liechtenstein; Switzerland is not part of the Eurozone.'
        }
    ];

    const SCIENCE_QUESTIONS = [
        // ====================================================================
        // EASY QUESTIONS (17)
        // ====================================================================
        {
            id: 'science_easy_01',
            category: 'Science',
            difficulty: 'easy',
            question: 'What is the chemical formula for pure water?',
            options: ['CO2', 'H2O', 'NaCl', 'O2'],
            answer: 1,
            explanation: 'Water consists of two hydrogen atoms covalently bonded to a single oxygen atom.'
        },
        {
            id: 'science_easy_02',
            category: 'Science',
            difficulty: 'easy',
            question: 'What biological process do green plants use to convert sunlight, water, and carbon dioxide into glucose and oxygen?',
            options: ['Respiration', 'Photosynthesis', 'Fermentation', 'Transpiration'],
            answer: 1,
            explanation: 'Photosynthesis occurs inside chloroplasts, using chlorophyll pigments to capture radiant solar energy.'
        },
        {
            id: 'science_easy_03',
            category: 'Science',
            difficulty: 'easy',
            question: 'What atmospheric gas do humans and other mammals primarily inhale to sustain cellular respiration?',
            options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
            answer: 2,
            explanation: 'Oxygen acts as the final electron acceptor in the mitochondrial electron transport chain during aerobic respiration.'
        },
        {
            id: 'science_easy_04',
            category: 'Science',
            difficulty: 'easy',
            question: 'Which planet in our solar system orbits closest to the Sun?',
            options: ['Venus', 'Mercury', 'Mars', 'Earth'],
            answer: 1,
            explanation: 'Mercury is the innermost planet, orbiting the Sun at an average distance of approximately 57.9 million kilometers.'
        },
        {
            id: 'science_easy_05',
            category: 'Science',
            difficulty: 'easy',
            question: 'What is the dense central region of an atom called, containing protons and neutrons?',
            options: ['Electron cloud', 'Nucleus', 'Molecule', 'Isotope'],
            answer: 1,
            explanation: 'The atomic nucleus holds virtually all of an atom\'s mass, packed with positively charged protons and neutral neutrons.'
        },
        {
            id: 'science_easy_06',
            category: 'Science',
            difficulty: 'easy',
            question: 'What fundamental force pulls physical objects downward toward the center of Earth?',
            options: ['Magnetism', 'Friction', 'Gravity', 'Centrifugal force'],
            answer: 2,
            explanation: 'Gravity is the universal attractive force between masses, causing free-falling objects near Earth to accelerate at 9.8 m/s².'
        },
        {
            id: 'science_easy_07',
            category: 'Science',
            difficulty: 'easy',
            question: 'What is the hardest naturally occurring mineral known on Earth?',
            options: ['Quartz', 'Topaz', 'Diamond', 'Corundum'],
            answer: 2,
            explanation: 'Diamond defines the maximum hardness rating of 10 on the Mohs scale due to its rigid 3D tetrahedral carbon covalent network.'
        },
        {
            id: 'science_easy_08',
            category: 'Science',
            difficulty: 'easy',
            question: 'How many total bones are typically present in a fully developed adult human skeleton?',
            options: ['186', '206', '226', '256'],
            answer: 1,
            explanation: 'While infants are born with around 270 bones, many fuse during childhood and adolescence, resulting in 206 adult bones.'
        },
        {
            id: 'science_easy_09',
            category: 'Science',
            difficulty: 'easy',
            question: 'What celestial phenomenon primarily causes ocean tides on Earth?',
            options: ['Ocean floor volcanic vents', 'Gravitational pull of the Moon and Sun', 'Prevailing hemisphere winds', 'Solar thermal radiation'],
            answer: 1,
            explanation: 'Tides are caused by the gravitational gradients exerted primarily by the Moon and secondarily by the Sun on Earth\'s oceans.'
        },
        {
            id: 'science_easy_10',
            category: 'Science',
            difficulty: 'easy',
            question: 'Which cells in the human circulatory system are specialized to transport oxygen to tissues?',
            options: ['White blood cells', 'Red blood cells', 'Platelets', 'Plasma cells'],
            answer: 1,
            explanation: 'Red blood cells (erythrocytes) are packed with iron-containing hemoglobin molecules that bind and carry oxygen.'
        },
        {
            id: 'science_easy_11',
            category: 'Science',
            difficulty: 'easy',
            question: 'What is the chemical formula for common table salt?',
            options: ['KCl', 'NaOH', 'NaCl', 'CaCl2'],
            answer: 2,
            explanation: 'Common table salt is sodium chloride (NaCl), composed of equal numbers of sodium cations and chloride anions.'
        },
        {
            id: 'science_easy_12',
            category: 'Science',
            difficulty: 'easy',
            question: 'At what temperature on the Celsius scale does pure liquid water freeze at standard atmospheric pressure?',
            options: ['-10°C', '0°C', '4°C', '32°C'],
            answer: 1,
            explanation: 'Pure water transitions from liquid to solid ice at 0 degrees Celsius (32 degrees Fahrenheit) under 1 atmosphere of pressure.'
        },
        {
            id: 'science_easy_13',
            category: 'Science',
            difficulty: 'easy',
            question: 'Which star sits at the exact gravitational center of our solar system?',
            options: ['Proxima Centauri', 'The Sun', 'Sirius', 'Polaris'],
            answer: 1,
            explanation: 'The Sun is a yellow dwarf (G2V) star that contains more than 99.8% of the entire mass of our solar system.'
        },
        {
            id: 'science_easy_14',
            category: 'Science',
            difficulty: 'easy',
            question: 'Which organ is housed within the cranium and serves as the command center of the human nervous system?',
            options: ['Heart', 'Brain', 'Lungs', 'Stomach'],
            answer: 1,
            explanation: 'The human brain contains roughly 86 billion neurons, coordinating cognitive thoughts, voluntary actions, and vital bodily functions.'
        },
        {
            id: 'science_easy_15',
            category: 'Science',
            difficulty: 'easy',
            question: 'What state of matter has a definite volume but adapts to the shape of the container holding it?',
            options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
            answer: 1,
            explanation: 'Liquids have fixed volumes due to cohesive intermolecular forces, yet lack rigid shape because molecules can slide past one another.'
        },
        {
            id: 'science_easy_16',
            category: 'Science',
            difficulty: 'easy',
            question: 'What optical instrument uses lenses or curved mirrors to magnify distant astronomical bodies?',
            options: ['Microscope', 'Telescope', 'Barometer', 'Periscope'],
            answer: 1,
            explanation: 'Telescopes collect and concentrate electromagnetic radiation from distant celestial objects to form magnified images.'
        },
        {
            id: 'science_easy_17',
            category: 'Science',
            difficulty: 'easy',
            question: 'Which subatomic particle has an elementary negative electric charge and orbits the atomic nucleus?',
            options: ['Proton', 'Neutron', 'Electron', 'Positron'],
            answer: 2,
            explanation: 'Electrons carry a charge of -1e and negligible mass compared to nucleons, occupying quantum energy shells around the nucleus.'
        },

        // ====================================================================
        // MEDIUM QUESTIONS (17)
        // ====================================================================
        {
            id: 'science_med_01',
            category: 'Science',
            difficulty: 'medium',
            question: 'What is the most abundant chemical element in Earth\'s atmosphere by volume?',
            options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'],
            answer: 1,
            explanation: 'Molecular nitrogen (N2) makes up approximately 78.08% of Earth\'s dry atmospheric volume, followed by oxygen at 20.95%.'
        },
        {
            id: 'science_med_02',
            category: 'Science',
            difficulty: 'medium',
            question: 'Which cellular organelle generates most of the chemical energy needed by eukaryotic cells?',
            options: ['Ribosome', 'Mitochondrion', 'Endoplasmic reticulum', 'Golgi apparatus'],
            answer: 1,
            explanation: 'Mitochondria are double-membraned organelles that produce the majority of cellular adenosine triphosphate (ATP).'
        },
        {
            id: 'science_med_03',
            category: 'Science',
            difficulty: 'medium',
            question: 'What is the chemical symbol for the element Gold on the periodic table?',
            options: ['Ag', 'Au', 'Fe', 'Pb'],
            answer: 1,
            explanation: 'The atomic symbol Au originates from "aurum", the classical Latin word meaning glowing dawn or gold.'
        },
        {
            id: 'science_med_04',
            category: 'Science',
            difficulty: 'medium',
            question: 'What is the approximate speed of electromagnetic radiation traveling in a vacuum?',
            options: ['150,000 km/s', '300,000 km/s', '450,000 km/s', '600,000 km/s'],
            answer: 1,
            explanation: 'Light moves through a vacuum at precisely 299,792.458 kilometers per second (commonly rounded to 300,000 km/s).'
        },
        {
            id: 'science_med_05',
            category: 'Science',
            difficulty: 'medium',
            question: 'What pH value indicates a completely neutral aqueous solution at 25°C?',
            options: ['0', '5', '7', '14'],
            answer: 2,
            explanation: 'At 25°C, a neutral solution has an equal concentration of H+ and OH- ions, corresponding to a pH of exactly 7.0.'
        },
        {
            id: 'science_med_06',
            category: 'Science',
            difficulty: 'medium',
            question: 'Which physicist published the three fundamental laws of motion and the law of universal gravitation in 1687?',
            options: ['Galileo Galilei', 'Isaac Newton', 'Albert Einstein', 'Johannes Kepler'],
            answer: 1,
            explanation: 'Sir Isaac Newton formulated classical mechanics and universal gravitation in his masterwork "Philosophiae Naturalis Principia Mathematica".'
        },
        {
            id: 'science_med_07',
            category: 'Science',
            difficulty: 'medium',
            question: 'What is the chemical symbol for the element Potassium on the periodic table?',
            options: ['P', 'Pt', 'K', 'Po'],
            answer: 2,
            explanation: 'Potassium\'s symbol K comes from "kalium", an alkaline salt derived from the Arabic term for calcined ashes.'
        },
        {
            id: 'science_med_08',
            category: 'Science',
            difficulty: 'medium',
            question: 'In which atmospheric layer is the protective ozone layer predominantly concentrated?',
            options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'],
            answer: 1,
            explanation: 'The stratosphere (roughly 15 to 35 km above sea level) contains over 90% of Earth\'s ozone, filtering solar UV-B rays.'
        },
        {
            id: 'science_med_09',
            category: 'Science',
            difficulty: 'medium',
            question: 'In molecular genetics, what does the biological acronym DNA stand for?',
            options: ['Deoxyribonucleic acid', 'Dinitroribosyl acid', 'Deoxynucleic aggregate', 'Dioxygenated nucleic alkaloid'],
            answer: 0,
            explanation: 'Deoxyribonucleic acid (DNA) is the biological polymer composed of nucleotide subunits encoding genetic blueprints.'
        },
        {
            id: 'science_med_10',
            category: 'Science',
            difficulty: 'medium',
            question: 'What is the standard International System (SI) unit of electrical resistance?',
            options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
            answer: 2,
            explanation: 'The ohm (symbol: Ω) quantifies electrical resistance, honoring German physicist and mathematician Georg Simon Ohm.'
        },
        {
            id: 'science_med_11',
            category: 'Science',
            difficulty: 'medium',
            question: 'Which planet in our solar system has the highest count of officially confirmed natural satellites (moons)?',
            options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
            answer: 1,
            explanation: 'Saturn leads the solar system with over 140 recognized moons, surpassing Jupiter\'s tally.'
        },
        {
            id: 'science_med_12',
            category: 'Science',
            difficulty: 'medium',
            question: 'What type of chemical bond is created when two atoms share valence electron pairs?',
            options: ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond'],
            answer: 1,
            explanation: 'Covalent bonds form through the cooperative sharing of one or more electron pairs between bonded atoms.'
        },
        {
            id: 'science_med_13',
            category: 'Science',
            difficulty: 'medium',
            question: 'Which endocrine gland in the human neck secretes thyroxine to control basal metabolic rate?',
            options: ['Adrenal gland', 'Thyroid gland', 'Pituitary gland', 'Pineal gland'],
            answer: 1,
            explanation: 'The thyroid gland synthesizes T3 and T4 hormones using iodine to regulate the speed of cellular metabolism.'
        },
        {
            id: 'science_med_14',
            category: 'Science',
            difficulty: 'medium',
            question: 'What type of radioactive decay involves the emission of a helium-4 nucleus from an unstable parent isotope?',
            options: ['Alpha decay', 'Beta minus decay', 'Beta plus decay', 'Gamma emission'],
            answer: 0,
            explanation: 'Alpha decay emits an alpha particle (two protons and two neutrons), decreasing the parent nucleus atomic number by 2 and mass by 4.'
        },
        {
            id: 'science_med_15',
            category: 'Science',
            difficulty: 'medium',
            question: 'What astronomical unit of length is defined by the mean distance from Earth to the Sun?',
            options: ['Light-year', 'Parsec', 'Astronomical Unit (AU)', 'Solar radius'],
            answer: 2,
            explanation: 'One Astronomical Unit (1 AU) is internationally defined as exactly 149,597,870,700 meters (roughly 93 million miles).'
        },
        {
            id: 'science_med_16',
            category: 'Science',
            difficulty: 'medium',
            question: 'Which physical law states that total energy in an isolated thermodynamic system remains constant over time?',
            options: ['Zeroth Law of Thermodynamics', 'First Law of Thermodynamics', 'Second Law of Thermodynamics', 'Third Law of Thermodynamics'],
            answer: 1,
            explanation: 'The First Law of Thermodynamics establishes the principle of conservation of energy: energy can transform, but cannot be created or destroyed.'
        },
        {
            id: 'science_med_17',
            category: 'Science',
            difficulty: 'medium',
            question: 'What biological term describes organisms whose body temperature varies with and depends upon the ambient environment?',
            options: ['Endothermic', 'Ectothermic', 'Homeothermic', 'Heterothermic'],
            answer: 1,
            explanation: 'Ectothermic organisms (such as amphibians and reptiles) rely primarily on environmental thermal sources to regulate body heat.'
        },

        // ====================================================================
        // HARD QUESTIONS (16)
        // ====================================================================
        {
            id: 'science_hard_01',
            category: 'Science',
            difficulty: 'hard',
            question: 'What fundamental physical constant links the energy of a photon directly to the frequency of its electromagnetic wave?',
            options: ['Boltzmann constant', 'Planck constant', 'Avogadro constant', 'Coulomb constant'],
            answer: 1,
            explanation: 'Planck\'s constant (h ≈ 6.626 x 10^-34 J·s) is the fundamental proportionality factor in quantum mechanics defined by E = hf.'
        },
        {
            id: 'science_hard_02',
            category: 'Science',
            difficulty: 'hard',
            question: 'What process during prophase I of meiosis allows non-sister chromatids of homologous chromosomes to exchange genetic segments?',
            options: ['Cytokinesis', 'Crossing over', 'Nondisjunction', 'Transcription'],
            answer: 1,
            explanation: 'Crossing over (homologous genetic recombination) breaks and rejoins maternal and paternal chromatids, generating genetic diversity.'
        },
        {
            id: 'science_hard_03',
            category: 'Science',
            difficulty: 'hard',
            question: 'What is the boundary around a black hole beyond which the escape velocity equals or exceeds the speed of light?',
            options: ['Photon sphere', 'Event horizon', 'Accretion disk', 'Ergosphere'],
            answer: 1,
            explanation: 'The event horizon is the spacetime perimeter where gravitational escape velocity reaches the speed of light, preventing any signal escape.'
        },
        {
            id: 'science_hard_04',
            category: 'Science',
            difficulty: 'hard',
            question: 'Which metal exhibits the highest electrical and thermal conductivity of any known element at standard room temperature?',
            options: ['Copper', 'Gold', 'Silver', 'Aluminum'],
            answer: 2,
            explanation: 'Silver (atomic number 47) possesses the highest electrical conductivity and thermal conductivity among all elemental metals.'
        },
        {
            id: 'science_hard_05',
            category: 'Science',
            difficulty: 'hard',
            question: 'Which gauge boson acts as the exchange particle mediating the strong nuclear interaction between quarks in quantum chromodynamics?',
            options: ['Photon', 'W boson', 'Gluon', 'Graviton'],
            answer: 2,
            explanation: 'Gluons are massless vector gauge bosons carrying color charge that mediate the strong nuclear force binding quarks into hadrons.'
        },
        {
            id: 'science_hard_06',
            category: 'Science',
            difficulty: 'hard',
            question: 'What is the internationally accepted numerical value of Avogadro\'s number, specifying entities per mole?',
            options: ['6.022 x 10^23', '3.141 x 10^21', '1.602 x 10^19', '9.109 x 10^28'],
            answer: 0,
            explanation: 'Avogadro\'s number is defined in the SI system as exactly 6.02214076 x 10^23 reciprocal moles (mol^-1).'
        },
        {
            id: 'science_hard_07',
            category: 'Science',
            difficulty: 'hard',
            question: 'Which enzyme family catalyzes the formation of new phosphodiester bonds to synthesize daughter DNA strands during replication?',
            options: ['RNA polymerase', 'DNA polymerase', 'DNA helicase', 'DNA ligase'],
            answer: 1,
            explanation: 'DNA polymerase synthesizes complementary strands from template DNA by adding deoxynucleotide triphosphates in the 5\' to 3\' direction.'
        },
        {
            id: 'science_hard_08',
            category: 'Science',
            difficulty: 'hard',
            question: 'Which seismic waves travel fastest through Earth\'s interior and possess the ability to propagate through both solid rock and liquid magma?',
            options: ['S-waves (Secondary)', 'P-waves (Primary)', 'Rayleigh waves', 'Love waves'],
            answer: 1,
            explanation: 'Primary (P) waves are compressional longitudinal waves that move fastest and can penetrate liquid zones like Earth\'s outer core.'
        },
        {
            id: 'science_hard_09',
            category: 'Science',
            difficulty: 'hard',
            question: 'What wave effect results in an observed frequency change when the wave source and detector move relative to each other?',
            options: ['Zeeman effect', 'Doppler effect', 'Compton effect', 'Photoelectric effect'],
            answer: 1,
            explanation: 'The Doppler effect causes perceived wave compression (higher frequency) during approach and stretching (lower frequency) during recession.'
        },
        {
            id: 'science_hard_10',
            category: 'Science',
            difficulty: 'hard',
            question: 'Which element\'s most common natural isotope is unique in containing no neutrons within its atomic nucleus?',
            options: ['Helium', 'Hydrogen', 'Lithium', 'Boron'],
            answer: 1,
            explanation: 'Protium (hydrogen-1) makes up over 99.98% of naturally occurring hydrogen and consists solely of one proton and one orbital electron.'
        },
        {
            id: 'science_hard_11',
            category: 'Science',
            difficulty: 'hard',
            question: 'Which quantum mechanical principle asserts that no two identical fermions can possess the identical set of four quantum numbers?',
            options: ["Heisenberg Uncertainty Principle", "Pauli Exclusion Principle", "Aufbau Principle", "Hund's Rule"],
            answer: 1,
            explanation: 'The Pauli Exclusion Principle dictates that fermions (like electrons) cannot occupy identical quantum states, creating atomic orbital shell architecture.'
        },
        {
            id: 'science_hard_12',
            category: 'Science',
            difficulty: 'hard',
            question: 'Which pulsating variable stars serve as critical standard candles in astronomy due to their period-luminosity relation?',
            options: ['T Tauri stars', 'Cepheid variables', 'Wolf-Rayet stars', 'White dwarfs'],
            answer: 1,
            explanation: 'Cepheid variables have pulsation periods tightly correlated with their intrinsic luminosity, allowing astronomers to calculate galactic distances.'
        },
        {
            id: 'science_hard_13',
            category: 'Science',
            difficulty: 'hard',
            question: 'What metabolic pathway within the mitochondrial matrix completely oxidizes acetyl-CoA into CO2 to yield NADH, FADH2, and ATP/GTP?',
            options: ['Calvin cycle', 'Citric Acid Cycle (Krebs cycle)', 'Cori cycle', 'Urea cycle'],
            answer: 1,
            explanation: 'The Citric Acid Cycle (Krebs cycle) processes acetyl-CoA derived from glycolysis and fatty acid oxidation to generate high-energy electron carriers.'
        },
        {
            id: 'science_hard_14',
            category: 'Science',
            difficulty: 'hard',
            question: 'Which chemical law states that the total pressure exerted by a mixture of non-reactive gases equals the sum of the partial pressures of each component?',
            options: ["Boyle's Law", "Charles's Law", "Dalton's Law", "Henry's Law"],
            answer: 2,
            explanation: 'Dalton\'s Law of partial pressures demonstrates that each gas in an ideal mixture exerts independent partial pressure adding to total system pressure.'
        },
        {
            id: 'science_hard_15',
            category: 'Science',
            difficulty: 'hard',
            question: 'In general relativity, what mathematical metric describes the static, uncharged, spherically symmetric spacetime geometry outside a non-rotating mass?',
            options: ['Kerr metric', 'Schwarzschild metric', 'Reissner-Nordström metric', 'Kerr-Newman metric'],
            answer: 1,
            explanation: 'Karl Schwarzschild solved Einstein\'s field equations in 1916 for spherically symmetric static mass configurations in a vacuum.'
        },
        {
            id: 'science_hard_16',
            category: 'Science',
            difficulty: 'hard',
            question: 'What organic functional group contains a nitrogen atom directly bonded to a carbonyl carbon (R-CO-NR\'R\') and forms protein peptide bonds?',
            options: ['Amines', 'Amides', 'Esters', 'Nitriles'],
            answer: 1,
            explanation: 'Amides form planar, resonance-stabilized peptide bonds that link amino acids together into rigid protein primary structures.'
        }
    ];

    const TECHNOLOGY_QUESTIONS = [
        // ====================================================================
        // EASY QUESTIONS (17)
        // ====================================================================
        {
            id: 'tech_easy_01',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What does the acronym CPU stand for in computer hardware architecture?',
            options: ['Central Processing Unit', 'Computer Power Unit', 'Core Processing Utility', 'Central Program Uplink'],
            answer: 0,
            explanation: 'The Central Processing Unit (CPU) executes primary instructions and coordinates digital calculations across the computer system.'
        },
        {
            id: 'tech_easy_02',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What does the common acronym PC stand for when referring to personal computers?',
            options: ['Personal Computer', 'Public Computer', 'Processing Core', 'Private Console'],
            answer: 0,
            explanation: 'Personal Computer (PC) describes a general-purpose microcomputer designed for direct individual operation.'
        },
        {
            id: 'tech_easy_03',
            category: 'Technology',
            difficulty: 'easy',
            question: 'Which multinational corporation created and develops the Windows operating system?',
            options: ['Apple', 'Microsoft', 'Google', 'IBM'],
            answer: 1,
            explanation: 'Microsoft released Windows version 1.0 in November 1985 as a graphical shell over MS-DOS.'
        },
        {
            id: 'tech_easy_04',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What does RAM stand for in personal computer memory specifications?',
            options: ['Random Access Memory', 'Read Access Module', 'Rapid Allocation Memory', 'Run Active Memory'],
            answer: 0,
            explanation: 'Random Access Memory (RAM) serves as volatile, ultra-fast memory holding active instructions and program data.'
        },
        {
            id: 'tech_easy_05',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What does the web protocol prefix HTTP stand for in internet navigation?',
            options: ['HyperText Transfer Protocol', 'High Technical Transfer Port', 'HyperText Telecommunications Program', 'Home Terminal Transfer Path'],
            answer: 0,
            explanation: 'HyperText Transfer Protocol (HTTP) is the foundational application protocol enabling distributed multimedia data exchange on the World Wide Web.'
        },
        {
            id: 'tech_easy_06',
            category: 'Technology',
            difficulty: 'easy',
            question: 'Which short-range radio technology connects wireless peripherals such as keyboards, mice, and headphones?',
            options: ['NFC', 'Bluetooth', 'Cellular LTE', 'Satellite'],
            answer: 1,
            explanation: 'Bluetooth operates on UHF 2.4 GHz frequencies to exchange data wirelessly between fixed and mobile devices over short distances.'
        },
        {
            id: 'tech_easy_07',
            category: 'Technology',
            difficulty: 'easy',
            question: 'Which mobile operating system is maintained by Google and powers smartphones worldwide?',
            options: ['iOS', 'Android', 'Symbian', 'BlackBerry OS'],
            answer: 1,
            explanation: 'Google leads development of the Android mobile operating system, which is based on an open-source modified Linux kernel.'
        },
        {
            id: 'tech_easy_08',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What does the letter S stand for in the secure website protocol prefix HTTPS?',
            options: ['System', 'Standard', 'Secure', 'Server'],
            answer: 2,
            explanation: 'HTTPS signifies that communication between browser and server is encrypted and authenticated using TLS/SSL cryptographic protocols.'
        },
        {
            id: 'tech_easy_09',
            category: 'Technology',
            difficulty: 'easy',
            question: 'Which handheld computer input device typically includes left and right click buttons and a scroll wheel?',
            options: ['Keyboard', 'Computer Mouse', 'Touchpad', 'Stylus'],
            answer: 1,
            explanation: 'The computer mouse was developed at Stanford Research Institute by Douglas Engelbart in the 1960s to control screen cursors.'
        },
        {
            id: 'tech_easy_10',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What does the universal hardware connection acronym USB stand for?',
            options: ['Universal Serial Bus', 'Unified System Base', 'Universal Synchronous Board', 'Universal System Bridge'],
            answer: 0,
            explanation: 'Universal Serial Bus (USB) specifies standardized physical connectors, power delivery, and communication protocols between computers and peripherals.'
        },
        {
            id: 'tech_easy_11',
            category: 'Technology',
            difficulty: 'easy',
            question: 'Which major social media network was founded by Mark Zuckerberg and his college roommates in 2004?',
            options: ['Twitter', 'Facebook', 'LinkedIn', 'Instagram'],
            answer: 1,
            explanation: 'Facebook was established in 2004 at Harvard University before expanding into a global social networking and technology corporation (Meta).'
        },
        {
            id: 'tech_easy_12',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What modern computer storage drive stores data persistently using non-volatile flash memory with no moving mechanical parts?',
            options: ['Floppy Disk', 'Hard Disk Drive (HDD)', 'Solid State Drive (SSD)', 'CD-ROM Drive'],
            answer: 2,
            explanation: 'Solid State Drives (SSDs) use semiconductor NAND flash cells, providing significantly faster read/write speeds and shock resistance compared to spinning HDDs.'
        },
        {
            id: 'tech_easy_13',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What does the web address acronym URL stand for?',
            options: ['Uniform Resource Locator', 'Universal Routing Link', 'Unified Resource Language', 'Universal Reference List'],
            answer: 0,
            explanation: 'A Uniform Resource Locator (URL) is an identifier specifying the network location and protocol used to retrieve an internet resource.'
        },
        {
            id: 'tech_easy_14',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What punctuation symbol is universally mandatory in every valid email address to separate the username from the domain?',
            options: ['#', '@', '$', '&'],
            answer: 1,
            explanation: 'The @ symbol was introduced by computer scientist Ray Tomlinson in 1971 to designate a recipient located at a specific network host.'
        },
        {
            id: 'tech_easy_15',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What fundamental unit of digital computer storage is formed by a group of exactly 8 bits?',
            options: ['Nibble', 'Byte', 'Kilobit', 'Word'],
            answer: 1,
            explanation: 'A byte is composed of eight contiguous binary digits (bits), capable of encoding values from 0 to 255 or an ASCII character.'
        },
        {
            id: 'tech_easy_16',
            category: 'Technology',
            difficulty: 'easy',
            question: 'Which Silicon Valley company developed the iPhone, iPad, Apple Watch, and Macintosh computers?',
            options: ['Apple', 'Microsoft', 'Samsung', 'Sony'],
            answer: 0,
            explanation: 'Apple Inc. was founded in Cupertino, California in 1976 by Steve Jobs, Steve Wozniak, and Ronald Wayne.'
        },
        {
            id: 'tech_easy_17',
            category: 'Technology',
            difficulty: 'easy',
            question: 'What does Wi-Fi technology primarily provide to modern consumer electronics?',
            options: ['Cellular phone carrier calls', 'Wireless local area networking (WLAN)', 'Satellite television reception', 'FM radio signals'],
            answer: 1,
            explanation: 'Wi-Fi implements IEEE 802.11 standards to provide local wireless networking connectivity to laptops, phones, and smart devices.'
        },

        // ====================================================================
        // MEDIUM QUESTIONS (17)
        // ====================================================================
        {
            id: 'tech_med_01',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What does DNS stand for in global internet architecture?',
            options: ['Domain Name System', 'Dynamic Network Security', 'Data Node Server', 'Digital Network Standard'],
            answer: 0,
            explanation: 'The Domain Name System (DNS) operates as the phonebook of the internet, resolving human-friendly hostnames into machine-routable IP addresses.'
        },
        {
            id: 'tech_med_02',
            category: 'Technology',
            difficulty: 'medium',
            question: 'Which open-source Unix-like operating system kernel was released by Finnish programmer Linus Torvalds in 1991?',
            options: ['FreeBSD', 'Linux', 'Solaris', 'MINIX'],
            answer: 1,
            explanation: 'Linus Torvalds created the Linux kernel in 1991, which forms the underlying foundation for Android, ChromeOS, and world server infrastructure.'
        },
        {
            id: 'tech_med_03',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What cyberattack floods targeted internet servers with fraudulent requests to overwhelm bandwidth and cause outages?',
            options: ['Phishing attack', 'Distributed Denial of Service (DDoS)', 'SQL injection', 'Man-in-the-middle attack'],
            answer: 1,
            explanation: 'A Distributed Denial of Service (DDoS) attack marshals compromised botnets to swamp target servers and prevent legitimate traffic from reaching them.'
        },
        {
            id: 'tech_med_04',
            category: 'Technology',
            difficulty: 'medium',
            question: 'Which global technology company developed the Chrome web browser and operates YouTube?',
            options: ['Yahoo', 'Google', 'Mozilla', 'Baidu'],
            answer: 1,
            explanation: 'Google launched the Chromium-based Chrome browser in 2008 and acquired video-sharing platform YouTube in 2006.'
        },
        {
            id: 'tech_med_05',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What does the hardware acronym GPU stand for in high-performance computing and graphics rendering?',
            options: ['General Processing Unit', 'Graphics Processing Unit', 'Global Peripheral Utility', 'Graph Pipeline Unit'],
            answer: 1,
            explanation: 'A Graphics Processing Unit (GPU) features a highly parallel architecture designed to accelerate 3D computer graphics and AI neural network calculations.'
        },
        {
            id: 'tech_med_06',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What is the primary role of a hardware router in computer networking?',
            options: ['Store permanent user files', 'Forward data packets between different computer networks', 'Convert digital audio to analog signals', 'Cool the system motherboard'],
            answer: 1,
            explanation: 'Routers operate at the Network Layer (Layer 3) of the OSI model, reading packet IP headers to direct traffic between distinct networks.'
        },
        {
            id: 'tech_med_07',
            category: 'Technology',
            difficulty: 'medium',
            question: 'In artificial intelligence, what field focuses on enabling software to comprehend and generate human languages?',
            options: ['Neural Logic Programming', 'Natural Language Processing (NLP)', 'Network Link Protocol', 'Node Linear Parsing'],
            answer: 1,
            explanation: 'Natural Language Processing (NLP) combines computational linguistics with machine learning to process human speech and written text.'
        },
        {
            id: 'tech_med_08',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What does VPN stand for in internet privacy and remote network connection tools?',
            options: ['Virtual Private Network', 'Verified Public Node', 'Variable Packet Network', 'Virtual Path Navigator'],
            answer: 0,
            explanation: 'A Virtual Private Network (VPN) creates an encrypted communication tunnel over public networks, masking user IP addresses and encrypting data.'
        },
        {
            id: 'tech_med_09',
            category: 'Technology',
            difficulty: 'medium',
            question: 'Which core internet transmission protocol uses a reliable three-way handshake (SYN, SYN-ACK, ACK) to establish connections?',
            options: ['UDP', 'TCP', 'ICMP', 'IGMP'],
            answer: 1,
            explanation: 'Transmission Control Protocol (TCP) ensures reliable, ordered, and error-checked delivery of byte streams across IP networks.'
        },
        {
            id: 'tech_med_10',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What social engineering cyberattack deceives users into revealing sensitive credentials via spoofed emails and bogus login pages?',
            options: ['Phishing', 'Buffer overflow', 'Cross-site scripting', 'Keylogging'],
            answer: 0,
            explanation: 'Phishing attacks disguise malicious communications as legitimate trusted institutions (like banks or IT administrators) to steal credentials.'
        },
        {
            id: 'tech_med_11',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What pioneering packet-switching network funded by the US Department of Defense in 1969 became the predecessor to the modern internet?',
            options: ['NSFNET', 'ARPANET', 'BITNET', 'ALOHAnet'],
            answer: 1,
            explanation: 'ARPANET (Advanced Research Projects Agency Network) developed TCP/IP and packet-switching protocols, forming the technical foundation of the internet.'
        },
        {
            id: 'tech_med_12',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What underlying memory semiconductor technology allows Solid State Drives to retain saved files without continuous electrical power?',
            options: ['Magnetic platters', 'NAND flash memory', 'Optical laser pits', 'Dynamic RAM refresh cycles'],
            answer: 1,
            explanation: 'NAND flash memory utilizes floating-gate or charge-trap transistors that retain electric charges representing bits even when disconnected from power.'
        },
        {
            id: 'tech_med_13',
            category: 'Technology',
            difficulty: 'medium',
            question: 'Which generation of cellular wireless technology introduced high-band millimeter-wave frequencies and gigabit data throughput?',
            options: ['3G', '4G LTE', '5G', '2G GSM'],
            answer: 2,
            explanation: '5G wireless networks utilize expanded sub-6 GHz and millimeter-wave (mmWave) spectrum bands to deliver low latency and high bandwidth.'
        },
        {
            id: 'tech_med_14',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What term describes an unpatched software security vulnerability that is actively exploited before the software creators become aware?',
            options: ['Trojan Horse', 'Zero-Day Vulnerability', 'Brute Force Flaw', 'Logic Bomb'],
            answer: 1,
            explanation: 'A Zero-Day vulnerability is an undisclosed flaw in software for which no official security patch exists, giving developers zero days to respond.'
        },
        {
            id: 'tech_med_15',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What does the pervasive networking acronym IoT stand for?',
            options: ['Internet of Things', 'Interface of Telecommunications', 'Integration of Technology', 'Internal Online Terminal'],
            answer: 0,
            explanation: 'The Internet of Things (IoT) encompasses everyday physical objects equipped with microcontrollers, sensors, and network connectivity.'
        },
        {
            id: 'tech_med_16',
            category: 'Technology',
            difficulty: 'medium',
            question: 'Which British mathematician and cryptanalyst proposed the Imitation Game benchmark for machine intelligence in 1950?',
            options: ['John von Neumann', 'Alan Turing', 'Claude Shannon', 'Ada Lovelace'],
            answer: 1,
            explanation: 'Alan Turing proposed the Turing Test in 1950 to evaluate whether a computer can produce responses indistinguishable from human thought.'
        },
        {
            id: 'tech_med_17',
            category: 'Technology',
            difficulty: 'medium',
            question: 'What class of non-relational databases stores data as nested JSON/BSON documents rather than tabular relations with strict schemas?',
            options: ['Relational SQL', 'Document-oriented NoSQL', 'Columnar OLAP', 'Flat CSV'],
            answer: 1,
            explanation: 'Document-oriented NoSQL databases (such as MongoDB) store semi-structured, schema-flexible documents, ideal for rapid web development.'
        },

        // ====================================================================
        // HARD QUESTIONS (16)
        // ====================================================================
        {
            id: 'tech_hard_01',
            category: 'Technology',
            difficulty: 'hard',
            question: 'In asymmetric public-key cryptography, which mathematical problem provides the foundational computational security for the RSA algorithm?',
            options: ['Discrete logarithm on elliptic curves', 'Integer factorization of large semiprime numbers', 'Knapsack subset sum problem', 'Finding collision in SHA-256'],
            answer: 1,
            explanation: 'RSA encryption relies on the asymmetry between easily multiplying two prime numbers and the extreme difficulty of factoring their large semiprime product.'
        },
        {
            id: 'tech_hard_02',
            category: 'Technology',
            difficulty: 'hard',
            question: 'What consensus mechanism does the original Bitcoin blockchain protocol employ to secure decentralized ledger updates and deter attacks?',
            options: ['Proof of Stake (PoS)', 'Proof of Work (PoW)', 'Proof of Authority (PoA)', 'Delegated Proof of Stake (DPoS)'],
            answer: 1,
            explanation: 'Bitcoin uses Proof of Work (Nakamoto consensus), requiring miners to find SHA-256 hashes below a target difficulty to append blocks.'
        },
        {
            id: 'tech_hard_03',
            category: 'Technology',
            difficulty: 'hard',
            question: 'How many total bits constitute an Internet Protocol version 6 (IPv6) network address?',
            options: ['64 bits', '128 bits', '256 bits', '512 bits'],
            answer: 1,
            explanation: 'IPv6 addresses use 128 bits (16 octets), providing approximately 3.4 x 10^38 unique addresses to prevent IPv4 address exhaustion.'
        },
        {
            id: 'tech_hard_04',
            category: 'Technology',
            difficulty: 'hard',
            question: 'What major hardware vulnerabilities disclosed in 2018 compromised modern CPUs by exploiting speculative execution and side-channel cache timing?',
            options: ['Heartbleed', 'Spectre and Meltdown', 'Shellshock', 'Stuxnet'],
            answer: 1,
            explanation: 'Spectre and Meltdown break hardware process isolation by exploiting branch prediction and out-of-order execution in contemporary microprocessors.'
        },
        {
            id: 'tech_hard_05',
            category: 'Technology',
            difficulty: 'hard',
            question: 'Which neural network architecture introduced in 2017 eliminated recurrent connections using multi-head self-attention mechanisms to power modern LLMs?',
            options: ['Convolutional Neural Network (CNN)', 'Recurrent Neural Network (RNN)', 'Transformer Architecture', 'Generative Adversarial Network (GAN)'],
            answer: 2,
            explanation: 'The Transformer architecture (from "Attention Is All You Need") processes tokens in parallel via self-attention, serving as the basis for GPT and modern AI.'
        },
        {
            id: 'tech_hard_06',
            category: 'Technology',
            difficulty: 'hard',
            question: 'What open-source container orchestration system was originally designed by Google engineers based on their internal Borg platform?',
            options: ['Docker Swarm', 'Kubernetes', 'Apache Mesos', 'Nomad'],
            answer: 1,
            explanation: 'Kubernetes (K8s) automates the deployment, scaling, load balancing, and management of containerized applications across compute clusters.'
        },
        {
            id: 'tech_hard_07',
            category: 'Technology',
            difficulty: 'hard',
            question: 'In quantum computing, what fundamental principle allows a qubit to represent a linear combination of states |0⟩ and |1⟩ simultaneously?',
            options: ['Quantum Entanglement', 'Quantum Superposition', 'Quantum Tunneling', 'Quantum Annealing'],
            answer: 1,
            explanation: 'Quantum superposition allows quantum systems to exist in linear combinations of orthogonal basis states until wave function collapse upon measurement.'
        },
        {
            id: 'tech_hard_08',
            category: 'Technology',
            difficulty: 'hard',
            question: 'In relational database transaction management, what property does the letter I represent in the ACID guarantees?',
            options: ['Integrity', 'Isolation', 'Indexing', 'Immutability'],
            answer: 1,
            explanation: 'In ACID (Atomicity, Consistency, Isolation, Durability), Isolation guarantees that concurrent transactions execute without data interference.'
        },
        {
            id: 'tech_hard_09',
            category: 'Technology',
            difficulty: 'hard',
            question: 'Which routing protocol serves as the standard Exterior Gateway Protocol (EGP) for exchanging routing prefixes across autonomous systems on the internet?',
            options: ['OSPF', 'RIP', 'Border Gateway Protocol (BGP)', 'IS-IS'],
            answer: 2,
            explanation: 'Border Gateway Protocol (BGP) is the standardized path-vector protocol that routes data traffic across autonomous systems comprising the internet backbone.'
        },
        {
            id: 'tech_hard_10',
            category: 'Technology',
            difficulty: 'hard',
            question: 'In operating systems, what critical condition arises when two processes are permanently blocked because each holds a lock on a resource the other needs?',
            options: ['Race condition', 'Deadlock', 'Starvation', 'Thrashing'],
            answer: 1,
            explanation: 'Deadlock describes a state where concurrent processes enter a circular wait condition holding mutual non-preemptible locks, stopping execution.'
        },
        {
            id: 'tech_hard_11',
            category: 'Technology',
            difficulty: 'hard',
            question: 'What fundamental limitation does Eric Brewer\'s CAP theorem establish for distributed data stores?',
            options: ['A system can achieve all three guarantees simultaneously under all conditions', 'A distributed data store can guarantee at most two of Consistency, Availability, and Partition Tolerance at once', 'Partition tolerance is impossible in networked environments', 'Consistency is mutually exclusive with fault tolerance'],
            answer: 1,
            explanation: 'The CAP theorem proves that in the event of a network partition (P), a distributed data store must compromise either Consistency (C) or Availability (A).'
        },
        {
            id: 'tech_hard_12',
            category: 'Technology',
            difficulty: 'hard',
            question: 'What advanced lithography technology utilizing 13.5 nm wavelength radiation is manufactured by ASML to print sub-5nm semiconductor features?',
            options: ['Deep Ultraviolet (DUV)', 'Extreme Ultraviolet (EUV)', 'Electron Beam Lithography (EBL)', 'X-Ray Lithography'],
            answer: 1,
            explanation: 'ASML\'s Extreme Ultraviolet (EUV) scanners focus 13.5 nm light using mirrors in high vacuum to pattern microscopic semiconductor transistors.'
        },
        {
            id: 'tech_hard_13',
            category: 'Technology',
            difficulty: 'hard',
            question: 'In 3D computer graphics, what computational rendering technique accurately simulates light interactions by tracing photon trajectories backward from the camera?',
            options: ['Rasterization', 'Ray Tracing', 'Phong Shading', 'Bilinear Filtering'],
            answer: 1,
            explanation: 'Ray tracing computes photorealistic optical phenomena (diffuse reflections, refractions, caustics, and soft shadows) by tracing simulated light paths.'
        },
        {
            id: 'tech_hard_14',
            category: 'Technology',
            difficulty: 'hard',
            question: 'Which cryptographic hash function produces an immutable 256-bit hash digest and is a member of the SHA-2 family designed by NIST/NSA?',
            options: ['MD5', 'SHA-1', 'SHA-256', 'CRC32'],
            answer: 2,
            explanation: 'SHA-256 processes input blocks to generate a fixed 32-byte (256-bit) digest with strong collision resistance and one-way properties.'
        },
        {
            id: 'tech_hard_15',
            category: 'Technology',
            difficulty: 'hard',
            question: 'What IETF standard protocol enables persistent, low-overhead, full-duplex communication over a single TCP socket between browser and server?',
            options: ['Long Polling', 'WebSocket', 'Server-Sent Events (SSE)', 'gRPC-Web'],
            answer: 1,
            explanation: 'Standardized under RFC 6455, WebSocket upgrades an HTTP connection to a full-duplex, bidirectional communication channel.'
        },
        {
            id: 'tech_hard_16',
            category: 'Technology',
            difficulty: 'hard',
            question: 'Which ultra-fast SRAM memory tier in microprocessor architecture sits directly on-die between CPU registers and system DRAM to reduce latency?',
            options: ['Page file', 'CPU Cache (L1, L2, L3)', 'Translation Lookaside Buffer only', 'Virtual Memory Swap'],
            answer: 1,
            explanation: 'Multi-level static RAM CPU caches (L1, L2, L3) buffer recently referenced data and instructions near execution pipelines, cutting DRAM access penalties.'
        }
    ];

    const COMPUTER_PROGRAMMING_QUESTIONS = [
        // ====================================================================
        // EASY QUESTIONS (17)
        // ====================================================================
        {
            id: 'prog_easy_01',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'In C programming, which standard library header file must be included to use printf() and scanf()?',
            options: ['<stdlib.h>', '<stdio.h>', '<string.h>', '<math.h>'],
            answer: 1,
            explanation: '<stdio.h> declares the standard input/output library functions, including printf() for formatted console output and scanf() for input.'
        },
        {
            id: 'prog_easy_02',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which punctuation character is required in C to terminate every executable statement?',
            options: ['Colon (:)', 'Period (.)', 'Semicolon (;)', 'Comma (,)'],
            answer: 2,
            explanation: 'In C syntax, every statement must end with a semicolon (;) to denote statement termination to the compiler.'
        },
        {
            id: 'prog_easy_03',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which format specifier is used with printf() in C to output a signed decimal integer?',
            options: ['%f', '%c', '%d', '%s'],
            answer: 2,
            explanation: '%d (or %i) instructs printf() to format and print a signed decimal integer.'
        },
        {
            id: 'prog_easy_04',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'What is the starting index of the first element in a standard C array?',
            options: ['0', '1', '-1', 'Any user-defined number'],
            answer: 0,
            explanation: 'Arrays in C are zero-indexed, meaning the first element of an array arr is located at arr[0].'
        },
        {
            id: 'prog_easy_05',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which escape sequence represents a newline character in C string literals?',
            options: ['\\t', '\\n', '\\r', '\\0'],
            answer: 1,
            explanation: 'The escape sequence \\n represents a newline character, advancing output to the beginning of the subsequent line.'
        },
        {
            id: 'prog_easy_06',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which standard stream object in C++ is used alongside the extraction operator (>>) to read console input?',
            options: ['cin', 'cout', 'cerr', 'clog'],
            answer: 0,
            explanation: 'std::cin is the standard console input stream object declared in C++ <iostream>, reading formatted input via the >> operator.'
        },
        {
            id: 'prog_easy_07',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which C++ keyword is used to define a user-defined blueprint containing attributes and methods with private visibility by default?',
            options: ['struct only', 'class', 'object', 'blueprint'],
            answer: 1,
            explanation: 'The class keyword defines a user-defined type with private access by default, forming the core mechanism for OOP encapsulation in C++.'
        },
        {
            id: 'prog_easy_08',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'What special member function of a C++ class shares its exact name with the class and runs automatically when an instance is created?',
            options: ['Destructor', 'Constructor', 'Initializer method', 'Factory'],
            answer: 1,
            explanation: 'A constructor is a member function that automatically initializes newly allocated objects of that class upon instantiation.'
        },
        {
            id: 'prog_easy_09',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which keyword is used in Python to define a user-created function?',
            options: ['function', 'def', 'func', 'define'],
            answer: 1,
            explanation: 'In Python, the def keyword precedes the function name and parameter list to declare and define a function block.'
        },
        {
            id: 'prog_easy_10',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which symbol is used in Python to begin a single-line comment?',
            options: ['//', '/*', '#', '--'],
            answer: 2,
            explanation: 'Python uses the hash symbol # to denote single-line comments, which are completely ignored by the interpreter.'
        },
        {
            id: 'prog_easy_11',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'What is the evaluated output of the Python expression: len(["apple", "banana", "cherry"])?',
            options: ['2', '3', '18', 'Error'],
            answer: 1,
            explanation: 'The built-in len() function returns the total number of items contained in a sequence; the list contains 3 string elements.'
        },
        {
            id: 'prog_easy_12',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'In modern JavaScript (ES6+), which variable declaration keyword prevents the assigned variable identifier from being reassigned?',
            options: ['var', 'let', 'const', 'static'],
            answer: 2,
            explanation: 'const creates a block-scoped constant reference that cannot be reassigned through subsequent assignment operations.'
        },
        {
            id: 'prog_easy_13',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'What built-in JavaScript method outputs debugging messages and values to the browser developer tools console?',
            options: ['print()', 'console.log()', 'System.out.println()', 'echo()'],
            answer: 1,
            explanation: 'console.log() writes string messages and evaluated JavaScript object hierarchies to the web developer debugging console.'
        },
        {
            id: 'prog_easy_14',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which HTML tag is used to create a clickable hyperlink connecting to another web page or URL?',
            options: ['<link>', '<a>', '<href>', '<url>'],
            answer: 1,
            explanation: 'The <a> (anchor) element paired with the href attribute generates a hyperlink to navigate to external URLs or page sections.'
        },
        {
            id: 'prog_easy_15',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'In CSS styling, which prefix symbol designates an ID selector targeting a specific HTML element by its id attribute?',
            options: ['. (period)', '# (hash)', '* (asterisk)', ': (colon)'],
            answer: 1,
            explanation: 'The # symbol defines an ID selector in CSS rules (such as #navbar), whereas . defines class selectors.'
        },
        {
            id: 'prog_easy_16',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'Which linear data structure enforces a Last-In, First-Out (LIFO) operational access order?',
            options: ['Queue', 'Stack', 'Linked List', 'Binary Tree'],
            answer: 1,
            explanation: 'A Stack permits element insertion (push) and deletion (pop) only at the top, operating under the Last-In, First-Out (LIFO) discipline.'
        },
        {
            id: 'prog_easy_17',
            category: 'Computer Programming',
            difficulty: 'easy',
            question: 'What fundamental precondition must an array satisfy before a binary search algorithm can be executed on it?',
            options: ['The array must contain only positive numbers', 'The array elements must be sorted in order', 'The array size must be a power of two', 'The array must be dynamically allocated'],
            answer: 1,
            explanation: 'Binary search repeatedly halves the search space based on relative comparisons, which strictly requires the input array to be sorted.'
        },

        // ====================================================================
        // MEDIUM QUESTIONS (17)
        // ====================================================================
        {
            id: 'prog_med_01',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'Which unary operator in C returns the physical memory address of a variable?',
            options: ['Asterisk (*)', 'Ampersand (&)', 'Arrow (->)', 'Tilde (~)'],
            answer: 1,
            explanation: 'The address-of operator & produces a pointer representing the memory location where the operand variable resides.'
        },
        {
            id: 'prog_med_02',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'Which standard C library function dynamically allocates a requested number of uninitialized bytes on the heap?',
            options: ['calloc()', 'malloc()', 'realloc()', 'free()'],
            answer: 1,
            explanation: 'malloc() (memory allocation) reserves a contiguous memory region of the requested byte size on the heap without zeroing memory.'
        },
        {
            id: 'prog_med_03',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'What is printed to the console by this C code: int x = 5; printf("%d", x++);?',
            options: ['5', '6', 'Error', 'Undefined'],
            answer: 0,
            explanation: 'The postfix increment operator x++ yields the original variable value (5) for the printf expression, and then increments x to 6 afterward.'
        },
        {
            id: 'prog_med_04',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'What character value marks the end of a standard string in C memory?',
            options: ['-1', '0 (\\0)', '32 (space)', '10 (\\n)'],
            answer: 1,
            explanation: 'In C, strings are null-terminated character sequences ending with the null character \\0 (numerical value 0).'
        },
        {
            id: 'prog_med_05',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'What occurs when a break statement executes inside a C loop or switch block?',
            options: ['Skips to the next iteration of the loop', 'Terminates the loop immediately and transfers control outside', 'Restarts the loop from the initial counter', 'Exits the entire program'],
            answer: 1,
            explanation: 'The break keyword causes immediate exit from the innermost enclosing for, while, do-while, or switch construct.'
        },
        {
            id: 'prog_med_06',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'Which C++ keyword is applied to a base class member function to enable dynamic dispatch and polymorphic overriding?',
            options: ['static', 'inline', 'virtual', 'mutable'],
            answer: 2,
            explanation: 'Declaring member functions virtual in C++ base classes creates a virtual method table (vtable) enabling runtime dynamic dispatch.'
        },
        {
            id: 'prog_med_07',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'Which operator must be used in C++ to properly deallocate memory allocated using the new[] array operator?',
            options: ['free()', 'delete', 'delete[]', 'dispose'],
            answer: 2,
            explanation: 'Memory allocated via new[] must be freed using delete[] to ensure destructors are invoked for every element in the array.'
        },
        {
            id: 'prog_med_08',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'In C++ Standard Template Library (STL), which container encapsulates a dynamically resizable array with fast amortized O(1) push_back?',
            options: ['std::list', 'std::vector', 'std::set', 'std::forward_list'],
            answer: 1,
            explanation: 'std::vector stores elements contiguously in heap memory, doubling capacity dynamically to provide amortized constant-time appends.'
        },
        {
            id: 'prog_med_09',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'What does the modern C++ programming paradigm RAII stand for?',
            options: ['Resource Allocation Is Initialization', 'Runtime Array Instance Indexing', 'Rapid Application Interface Integration', 'Recursive Algorithm Iteration Instance'],
            answer: 0,
            explanation: 'RAII binds resource holding (memory, locks, file handles) to object lifetime, ensuring cleanup in destructors when leaving scope.'
        },
        {
            id: 'prog_med_10',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'In Python, which of the following standard sequence data types is immutable once instantiated?',
            options: ['list', 'dict', 'set', 'tuple'],
            answer: 3,
            explanation: 'A tuple is an immutable Python sequence; once created, its elements cannot be modified, reassigned, or appended.'
        },
        {
            id: 'prog_med_11',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'What is the evaluated result of the Python slicing expression: [1, 2, 3, 4, 5][1:4]?',
            options: ['[1, 2, 3]', '[2, 3, 4]', '[2, 3, 4, 5]', '[1, 2, 3, 4]'],
            answer: 1,
            explanation: 'Python slicing includes the start index (1, holding 2) and stops before the end index (4, holding up to index 3, which is 4), yielding [2, 3, 4].'
        },
        {
            id: 'prog_med_12',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'What distinguishes the == and === comparison operators in JavaScript?',
            options: ['== is strict equality; === performs type coercion', '=== checks value and type without coercion; == performs implicit type coercion', 'There is no difference in modern JavaScript', '=== only works for comparing strings'],
            answer: 1,
            explanation: '=== evaluates strict equality requiring identical types and values, whereas == performs implicit type coercion prior to value comparison.'
        },
        {
            id: 'prog_med_13',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'Which JavaScript Array method returns a new array containing the results of invoking a callback function on each element?',
            options: ['forEach()', 'map()', 'filter()', 'reduce()'],
            answer: 1,
            explanation: 'Array.prototype.map() constructs and returns a new array formed by applying the transformation callback to every element.'
        },
        {
            id: 'prog_med_14',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'In the CSS Box Model, what layer directly separates the element content area from the border?',
            options: ['Margin', 'Padding', 'Outline', 'Border-radius'],
            answer: 1,
            explanation: 'The CSS box model layers outward as: Content -> Padding -> Border -> Margin. Padding clears an area around the content inside the border.'
        },
        {
            id: 'prog_med_15',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'In CSS Flexbox layouts, which property governs the alignment of flex items along the perpendicular cross-axis?',
            options: ['justify-content', 'align-items', 'flex-direction', 'flex-wrap'],
            answer: 1,
            explanation: 'justify-content positions items along the main axis, while align-items defines default alignment along the cross-axis.'
        },
        {
            id: 'prog_med_16',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'What is the average-case asymptotic time complexity of searching for a value in a balanced Binary Search Tree?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            answer: 1,
            explanation: 'A balanced BST (like an AVL or Red-Black tree) maintains a logarithmic height proportional to log2(n), giving O(log n) average search time.'
        },
        {
            id: 'prog_med_17',
            category: 'Computer Programming',
            difficulty: 'medium',
            question: 'Which abstract data structure operates on a First-In, First-Out (FIFO) discipline and is foundational for breadth-first graph traversal?',
            options: ['Stack', 'Queue', 'Max-Heap', 'Priority Trie'],
            answer: 1,
            explanation: 'A Queue manages data in a First-In, First-Out (FIFO) sequence, serving as the standard frontier structure for Breadth-First Search (BFS).'
        },

        // ====================================================================
        // HARD QUESTIONS (16)
        // ====================================================================
        {
            id: 'prog_hard_01',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In C programming, what occurs if code attempts to read or write through a pointer after that memory has been released via free(ptr)?',
            options: ['The compiler throws a syntax error', 'It results in undefined behavior (dangling pointer access)', 'The pointer automatically evaluates to 0', 'The operating system re-allocates the memory'],
            answer: 1,
            explanation: 'Accessing memory via a freed pointer constitutes a use-after-free bug, which invokes undefined behavior and can cause crashes or exploits.'
        },
        {
            id: 'prog_hard_02',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In C, what is the effect of declaring a local variable within a function using the static storage class specifier?',
            options: ['Makes the variable accessible in all other translation units', 'Preserves the variable value across multiple function calls throughout program lifetime', 'Allocates the variable in CPU register memory', 'Prevents the variable from ever being modified'],
            answer: 1,
            explanation: 'A static local variable in C is initialized once and retains its value between function invocations, existing for the program duration.'
        },
        {
            id: 'prog_hard_03',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'What does the C declaration int (*func_ptr)(int, int); signify?',
            options: ['A function that returns a pointer to an array of integers', 'A pointer to a function taking two integers and returning an integer', 'An array of function pointers taking integer arguments', 'A syntax error in standard C'],
            answer: 1,
            explanation: 'The parentheses around (*func_ptr) establish that func_ptr is a function pointer accepting two int parameters and returning an int.'
        },
        {
            id: 'prog_hard_04',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'What is the consequence of accessing an index beyond declared array bounds in standard C (such as writing to arr[10] on int arr[10])?',
            options: ['An ArrayIndexOutOfBoundsException is thrown at runtime', 'Undefined behavior and potential memory corruption or buffer overflow', 'The array automatically doubles its capacity', 'The compiler replaces the write with a no-op'],
            answer: 1,
            explanation: 'Standard C performs no automatic bounds checking; writing outside array boundaries causes undefined behavior and buffer overflow risks.'
        },
        {
            id: 'prog_hard_05',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In C memory management, what distinguishes calloc(num, size) from malloc(num * size)?',
            options: ['Allocates memory in read-only segment', 'Initializes all allocated bytes to zero', 'Prevents the allocated block from being freed', 'Executes faster on all architectures'],
            answer: 1,
            explanation: 'calloc() allocates memory and zeros out every byte in the allocated block, whereas malloc() leaves heap memory uninitialized.'
        },
        {
            id: 'prog_hard_06',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In C++ object-oriented design, what issue arises when a class inherits from two derived classes that both share a common base, and how is it resolved?',
            options: ['Slicing problem, resolved by dynamic_cast', 'Diamond problem, resolved by virtual inheritance', 'Vtable collision, resolved by friend classes', 'Compilation cycle, resolved by namespaces'],
            answer: 1,
            explanation: 'The Diamond Problem produces ambiguous duplicate base subobjects; virtual base inheritance ensures only one shared subobject is created.'
        },
        {
            id: 'prog_hard_07',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In C++11 and modern C++, what operation does the utility function std::move() actually perform on an argument?',
            options: ['Physically copies memory to a new location', 'Unconditionally casts its argument to an rvalue reference (T&&)', 'Deletes the original object immediately', 'Swaps two objects in constant time'],
            answer: 1,
            explanation: 'std::move() does not move data itself; it performs an unconditional static cast of an lvalue to an rvalue reference, enabling move semantics.'
        },
        {
            id: 'prog_hard_08',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'What type of member function must a C++ class declare to be recognized as an abstract base class that cannot be instantiated?',
            options: ['At least one virtual destructor', 'At least one pure virtual function (= 0)', 'A private default constructor', 'An overloaded assignment operator'],
            answer: 1,
            explanation: 'A class possessing at least one pure virtual function (virtual void fn() = 0;) becomes abstract, requiring subclasses to supply implementations.'
        },
        {
            id: 'prog_hard_09',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In Python object-oriented programming, what is the exact responsibility of the __init__ method?',
            options: ['Allocates memory before instance creation', 'Acts as the instance initializer method called after the object is created', 'Destroys instance references during garbage collection', 'Registers class methods with global scope'],
            answer: 1,
            explanation: 'In Python, __new__ constructs the object instance in memory, and __init__ initializes instance attributes on self.'
        },
        {
            id: 'prog_hard_10',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'Which Python keyword transforms a standard function into a generator that produces values lazily upon iteration?',
            options: ['generate', 'yield', 'lazy', 'return from'],
            answer: 1,
            explanation: 'Using the yield keyword within a function turns it into a generator function, pausing execution state and yielding values on demand.'
        },
        {
            id: 'prog_hard_11',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In JavaScript execution context, what constitutes a closure?',
            options: ['A mechanism that forces garbage collection', 'A function bundled together with references to its surrounding lexical environment', 'A method that seals an object from property additions', 'An anonymous function executed immediately'],
            answer: 1,
            explanation: 'A closure is the pairing of a function with its enclosing lexical scope, allowing access to outer variables even after the outer function has returned.'
        },
        {
            id: 'prog_hard_12',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In CSS styling, how does applying box-sizing: border-box alter an element total rendered width calculation?',
            options: ['Padding and border are included within the specified width and height', 'Padding and border are added outside the specified width', 'Only margins are included in the width calculation', 'It restricts width to the screen viewport'],
            answer: 0,
            explanation: 'box-sizing: border-box incorporates both padding and border thicknesses inside the assigned width and height dimensions.'
        },
        {
            id: 'prog_hard_13',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'What is the worst-case asymptotic time complexity of standard QuickSort when consistently poor pivot elements are chosen?',
            options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(2^n)'],
            answer: 2,
            explanation: 'If QuickSort repeatedly picks extreme elements as pivots, partitioning produces unbalanced subproblems of sizes 0 and n-1, degrading performance to O(n²).'
        },
        {
            id: 'prog_hard_14',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'Which divide-and-conquer sorting algorithm guarantees an optimal O(n log n) worst-case time complexity across all inputs?',
            options: ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Selection Sort'],
            answer: 2,
            explanation: 'Merge Sort reliably divides arrays in half and merges sorted halves in linear time, guaranteeing O(n log n) worst-case runtime.'
        },
        {
            id: 'prog_hard_15',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'What data structure maps keys to array indices via a hash function to achieve O(1) average-time lookups and insertions?',
            options: ['Hash Table (Hash Map)', 'Binary Heap', 'B-Tree', 'Disjoint Set'],
            answer: 0,
            explanation: 'Hash Tables (or Hash Maps) compute hash codes to index buckets, delivering average constant-time O(1) key retrieval.'
        },
        {
            id: 'prog_hard_16',
            category: 'Computer Programming',
            difficulty: 'hard',
            question: 'In graph theory, which greedy algorithm calculates the shortest path from a source vertex to all other vertices in a non-negative weighted graph?',
            options: ["Kruskal's Algorithm", "Dijkstra's Algorithm", "Floyd-Warshall Algorithm", "Tarjan's Algorithm"],
            answer: 1,
            explanation: 'Dijkstra\'s algorithm maintains min-priority queue distances to determine single-source shortest paths in O((V + E) log V) time.'
        }
    ];

    const SPORTS_QUESTIONS = [
        // ====================================================================
        // EASY QUESTIONS (17)
        // ====================================================================
        {
            id: 'sports_easy_01',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the captain of the Indian cricket team that won India\'s first ever ICC Cricket World Cup in 1983?',
            options: ['Sunil Gavaskar', 'Kapil Dev', 'Mohinder Amarnath', 'Ravi Shastri'],
            answer: 1,
            explanation: 'Kapil Dev led India to their historic 1983 World Cup victory, defeating the West Indies by 43 runs in the final at Lord\'s.'
        },
        {
            id: 'sports_easy_02',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who is widely referred to as the "Master Blaster" and "God of Cricket" in Indian cricket history?',
            options: ['Rahul Dravid', 'Sachin Tendulkar', 'Sourav Ganguly', 'VVS Laxman'],
            answer: 1,
            explanation: 'Sachin Tendulkar scored 100 international centuries and over 34,000 international runs across a legendary 24-year career.'
        },
        {
            id: 'sports_easy_03',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'How many deliveries (balls) make up one standard legal over in international cricket?',
            options: ['4', '6', '8', '10'],
            answer: 1,
            explanation: 'A standard over in modern cricket consists of 6 consecutive legal deliveries bowled from one end of the pitch.'
        },
        {
            id: 'sports_easy_04',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian cricket captain hit the match-winning six over long-on to seal victory in the 2011 ICC Men\'s Cricket World Cup final?',
            options: ['Gautam Gambhir', 'MS Dhoni', 'Yuvraj Singh', 'Virender Sehwag'],
            answer: 1,
            explanation: 'MS Dhoni finished on 91 not out, famously launching Nuwan Kulasekara for six over long-on at Wankhede Stadium to win the 2011 World Cup.'
        },
        {
            id: 'sports_easy_05',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the distance between the two sets of wickets on a standard cricket pitch?',
            options: ['18 yards', '20 yards', '22 yards', '24 yards'],
            answer: 2,
            explanation: 'A cricket pitch measures exactly 22 yards (66 feet or approximately 20.12 meters) between the bowling creases.'
        },
        {
            id: 'sports_easy_06',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country hosted and won the inaugural ICC Men\'s T20 World Cup tournament in 2007?',
            options: ['South Africa hosted, India won', 'India hosted, Pakistan won', 'England hosted, West Indies won', 'Australia hosted, India won'],
            answer: 0,
            explanation: 'South Africa hosted the inaugural 2007 ICC World Twenty20, where MS Dhoni\'s young Indian team defeated Pakistan by 5 runs in the final.'
        },
        {
            id: 'sports_easy_07',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'In cricket, how many runs are awarded when a batter hits the ball over the boundary rope on the full without bouncing?',
            options: ['4 runs', '5 runs', '6 runs', '8 runs'],
            answer: 2,
            explanation: 'Under MCC Law 19, a boundary 6 is scored when the struck ball clears the boundary rope on the fly without contacting the ground.'
        },
        {
            id: 'sports_easy_08',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which IPL franchise has won five IPL championships under the captaincy of Rohit Sharma?',
            options: ['Chennai Super Kings', 'Mumbai Indians', 'Kolkata Knight Riders', 'Royal Challengers Bengaluru'],
            answer: 1,
            explanation: 'Rohit Sharma captained Mumbai Indians to five IPL titles in 2013, 2015, 2017, 2019, and 2020.'
        },
        {
            id: 'sports_easy_09',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the first batter in international cricket history to score a double century (200*) in a Men\'s One Day International (ODI)?',
            options: ['Virender Sehwag', 'Chris Gayle', 'Sachin Tendulkar', 'Rohit Sharma'],
            answer: 2,
            explanation: 'Sachin Tendulkar scored 200 not out off 147 balls against South Africa at Gwalior on February 24, 2010.'
        },
        {
            id: 'sports_easy_10',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the historic biennial Test cricket series played between England and Australia called?',
            options: ['The Border-Gavaskar Trophy', 'The Ashes', 'The Frank Worrell Trophy', "The Basil D'Oliveira Trophy"],
            answer: 1,
            explanation: 'The Ashes originated in 1882 following an obituary published in The Sporting Times lamenting that English cricket had died and the ashes would be taken to Australia.'
        },
        {
            id: 'sports_easy_11',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which legendary Indian batter was nicknamed "The Wall" for his rock-solid defensive technique in Test cricket?',
            options: ['VVS Laxman', 'Rahul Dravid', 'Cheteshwar Pujara', 'Sunil Gavaskar'],
            answer: 1,
            explanation: 'Rahul Dravid earned the moniker "The Wall" after facing 31,258 balls across 164 Tests, more than any other batter in Test history.'
        },
        {
            id: 'sports_easy_12',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What color ball is traditionally used in daytime Test matches?',
            options: ['White', 'Red', 'Pink', 'Yellow'],
            answer: 1,
            explanation: 'Standard day Test matches use a red leather ball, while day-night Tests use pink balls and limited-overs matches use white balls.'
        },
        {
            id: 'sports_easy_13',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian all-rounder famously smashed 6 sixes in a single over off Stuart Broad in the 2007 T20 World Cup?',
            options: ['MS Dhoni', 'Yuvraj Singh', 'Virender Sehwag', 'Suresh Raina'],
            answer: 1,
            explanation: 'Yuvraj Singh hit 6 sixes off Stuart Broad at Kingsmead, Durban on September 19, 2007, reaching his fifty in just 12 balls.'
        },
        {
            id: 'sports_easy_14',
            category: 'Sports',
            topic: 'Football',
            difficulty: 'easy',
            question: 'Which country won the FIFA Men\'s World Cup in Qatar 2022 under the captaincy of Lionel Messi?',
            options: ['France', 'Argentina', 'Brazil', 'Croatia'],
            answer: 1,
            explanation: 'Argentina defeated France on penalties after a 3-3 thriller in the 2022 World Cup final in Lusail to lift their third title.'
        },
        {
            id: 'sports_easy_15',
            category: 'Sports',
            topic: 'Badminton',
            difficulty: 'easy',
            question: 'Which Indian badminton player won consecutive Olympic medals in women\'s singles at Rio 2016 (Silver) and Tokyo 2020 (Bronze)?',
            options: ['Saina Nehwal', 'PV Sindhu', 'Jwala Gutta', 'Ashwini Ponnappa'],
            answer: 1,
            explanation: 'PV Sindhu became the first Indian woman to win two individual Olympic medals by winning silver in 2016 and bronze in 2021.'
        },
        {
            id: 'sports_easy_16',
            category: 'Sports',
            topic: 'Hockey',
            difficulty: 'easy',
            question: 'Who is universally revered as the greatest field hockey player of all time and known as the "Wizard of Hockey"?',
            options: ['Major Dhyan Chand', 'Balbir Singh Sr.', 'Dhanraj Pillay', 'Manpreet Singh'],
            answer: 0,
            explanation: 'Major Dhyan Chand led India to three consecutive Olympic gold medals (1928, 1932, 1936), scoring over 400 goals in his career.'
        },
        {
            id: 'sports_easy_17',
            category: 'Sports',
            topic: 'Olympics',
            difficulty: 'easy',
            question: 'Who won India\'s first ever Olympic gold medal in track and field athletics by winning the men\'s javelin throw at Tokyo 2020?',
            options: ['Milkha Singh', 'Neeraj Chopra', 'Abhinav Bindra', 'Bajrang Punia'],
            answer: 1,
            explanation: 'Neeraj Chopra threw 87.58 meters on August 7, 2021 at the Tokyo Olympics to claim India\'s historic first track and field gold.'
        },

        // ====================================================================
        // MEDIUM QUESTIONS (17)
        // ====================================================================
        {
            id: 'sports_med_01',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian spinner became the first Indian bowler to take a Test hat-trick, achieving it against Australia at Eden Gardens in 2001?',
            options: ['Anil Kumble', 'Harbhajan Singh', 'Ravichandran Ashwin', 'Erapalli Prasanna'],
            answer: 1,
            explanation: 'Harbhajan Singh dismissed Ricky Ponting, Adam Gilchrist, and Shane Warne off consecutive deliveries at Eden Gardens in March 2001.'
        },
        {
            id: 'sports_med_02',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who holds the record for the highest individual score in a Men\'s One Day International with an innings of 264 runs?',
            options: ['Martin Guptill', 'Chris Gayle', 'Rohit Sharma', 'Virender Sehwag'],
            answer: 2,
            explanation: 'Rohit Sharma smashed 264 off 173 balls against Sri Lanka at Eden Gardens, Kolkata on November 13, 2014.'
        },
        {
            id: 'sports_med_03',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler finished his Test career with 800 wickets, the highest tally in Test cricket history?',
            options: ['Shane Warne', 'Muttiah Muralitharan', 'Anil Kumble', 'James Anderson'],
            answer: 1,
            explanation: 'Sri Lanka\'s Muttiah Muralitharan claimed 800 Test wickets in 133 matches, capturing his 800th wicket on his final Test delivery in 2010.'
        },
        {
            id: 'sports_med_04',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was the player of the tournament in India\'s triumphant 2011 ICC Cricket World Cup campaign?',
            options: ['Zaheer Khan', 'Yuvraj Singh', 'Sachin Tendulkar', 'Gautam Gambhir'],
            answer: 1,
            explanation: 'Yuvraj Singh was named Player of the Tournament after scoring 362 runs and taking 15 wickets with his left-arm spin.'
        },
        {
            id: 'sports_med_05',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'What is the prestigious bilateral Test cricket trophy contested between India and Australia called?',
            options: ['Pataudi Trophy', 'Border-Gavaskar Trophy', 'Anthony de Mello Trophy', 'Warne-Muralidaran Trophy'],
            answer: 1,
            explanation: 'The Border-Gavaskar Trophy was inaugurated in 1996, named in honor of former legendary captains Allan Border and Sunil Gavaskar.'
        },
        {
            id: 'sports_med_06',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian bowler took all 10 wickets in a single Test innings against Pakistan at the Feroz Shah Kotla in 1999?',
            options: ['Kapil Dev', 'Javagal Srinath', 'Anil Kumble', 'Harbhajan Singh'],
            answer: 2,
            explanation: 'Anil Kumble took 10 for 74 in the second innings in Delhi on February 7, 1999, joining England\'s Jim Laker as only the second bowler to achieve the feat.'
        },
        {
            id: 'sports_med_07',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who won the inaugural season of the Indian Premier League (IPL) in 2008 under the inspirational captaincy of Shane Warne?',
            options: ['Chennai Super Kings', 'Rajasthan Royals', 'Delhi Daredevils', 'Kings XI Punjab'],
            answer: 1,
            explanation: 'Shane Warne led the underdog Rajasthan Royals to victory in the inaugural 2008 IPL final, defeating Chennai Super Kings on the final delivery.'
        },
        {
            id: 'sports_med_08',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'What cricket term describes a batter being dismissed without facing a single legal delivery?',
            options: ['Golden duck', 'Diamond duck', 'Silver duck', 'Platinum duck'],
            answer: 1,
            explanation: 'A diamond duck occurs when a batter is dismissed (typically run out, or stumped off a wide) without facing a legal delivery.'
        },
        {
            id: 'sports_med_09',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was the first batter in Test cricket history to cross the landmark of 10,000 career runs?',
            options: ['Allan Border', 'Sunil Gavaskar', 'Brian Lara', 'Geoffrey Boycott'],
            answer: 1,
            explanation: 'Sunil Gavaskar reached 10,000 Test runs against Pakistan in Ahmedabad on March 7, 1987, finishing his career with 10,122 runs.'
        },
        {
            id: 'sports_med_10',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which venue is universally revered as the "Home of Cricket" and houses the MCC headquarters?',
            options: ['The Oval', "Lord's Cricket Ground", 'Melbourne Cricket Ground', 'Eden Gardens'],
            answer: 1,
            explanation: 'Lord\'s in St John\'s Wood, London, founded by Thomas Lord in 1814, is internationally acknowledged as the Home of Cricket.'
        },
        {
            id: 'sports_med_11',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which nation has won the most ICC Men\'s Cricket World Cup (50-over) titles?',
            options: ['India', 'West Indies', 'Australia', 'England'],
            answer: 2,
            explanation: 'Australia has won the Men\'s ODI World Cup a record 6 times (1987, 1999, 2003, 2007, 2015, and 2023).'
        },
        {
            id: 'sports_med_12',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who scored the fastest century in Men\'s One Day International history, reaching three figures in just 31 balls?',
            options: ['Shahid Afridi', 'Corey Anderson', 'AB de Villiers', 'Glenn Maxwell'],
            answer: 2,
            explanation: 'South Africa\'s AB de Villiers struck a century off 31 deliveries against the West Indies in Johannesburg on January 18, 2015.'
        },
        {
            id: 'sports_med_13',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In cricket umpiring, what is signaled when an umpire taps their shoulder with their hand?',
            options: ['No-ball', 'Short run', 'Dead ball', 'Wide'],
            answer: 1,
            explanation: 'Under MCC Laws, an umpire signals a short run by tapping their near shoulder with their fingers and calling "short run".'
        },
        {
            id: 'sports_med_14',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian batter became only the second Indian after Virender Sehwag to score a triple century in Test cricket (303* vs England in 2016)?',
            options: ['Karun Nair', 'Virat Kohli', 'Cheteshwar Pujara', 'KL Rahul'],
            answer: 0,
            explanation: 'Karun Nair scored 303 not out against England at the MA Chidambaram Stadium in Chennai in December 2016 in his debut Test series.'
        },
        {
            id: 'sports_med_15',
            category: 'Sports',
            topic: 'Football',
            difficulty: 'medium',
            question: 'Which football club has won the UEFA Champions League / European Cup a record 15 times as of 2024?',
            options: ['AC Milan', 'Bayern Munich', 'Real Madrid', 'Liverpool'],
            answer: 2,
            explanation: 'Real Madrid extended their record in 2024 by claiming their 15th European title at Wembley Stadium.'
        },
        {
            id: 'sports_med_16',
            category: 'Sports',
            topic: 'Badminton',
            difficulty: 'medium',
            question: 'Who became the first Indian to win the prestigious All England Open Badminton Championships in men\'s singles in 1980?',
            options: ['Pullela Gopichand', 'Prakash Padukone', 'Syed Modi', 'Chetan Anand'],
            answer: 1,
            explanation: 'Prakash Padukone defeated Indonesia\'s Liem Swie King in the 1980 final at Wembley, becoming the first Indian to win the tournament.'
        },
        {
            id: 'sports_med_17',
            category: 'Sports',
            topic: 'Tennis',
            difficulty: 'medium',
            question: 'Which men\'s tennis player has won the French Open (Roland Garros) men\'s singles title a record 14 times on clay?',
            options: ['Roger Federer', 'Rafael Nadal', 'Novak Djokovic', 'Bjorn Borg'],
            answer: 1,
            explanation: 'Known as the "King of Clay", Rafael Nadal captured 14 Roland Garros titles between 2005 and 2022 with an astonishing 112-4 match record.'
        },

        // ====================================================================
        // HARD QUESTIONS (16)
        // ====================================================================
        {
            id: 'sports_hard_01',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'What was Sir Donald Bradman\'s legendary career Test batting average when he was dismissed for a duck in his final Test innings at The Oval in 1948?',
            options: ['98.88', '99.94', '101.40', '97.65'],
            answer: 1,
            explanation: 'Needing just 4 runs to finish with an average of 100.00, Bradman was bowled for zero by Eric Hollies, leaving his career average at 99.94 across 52 Tests.'
        },
        {
            id: 'sports_hard_02',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In which year did India play its very first official Test match in international cricket history at Lord\'s against England?',
            options: ['1928', '1932', '1936', '1947'],
            answer: 1,
            explanation: 'CK Nayudu captained the all-India team in their inaugural Test match at Lord\'s starting on June 25, 1932.'
        },
        {
            id: 'sports_hard_03',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who holds the all-time highest individual score in first-class cricket history with an unbeaten innings of 501 runs?',
            options: ['Hanif Mohammad', 'Brian Lara', 'Don Bradman', 'Graeme Hick'],
            answer: 1,
            explanation: 'West Indies batting maestro Brian Lara scored 501 not out for Warwickshire against Durham at Edgbaston in June 1994.'
        },
        {
            id: 'sports_hard_04',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian bowler holds the record for the most Test wickets taken in a single calendar year for India with 72 wickets in 1979?',
            options: ['Anil Kumble', 'Kapil Dev', 'Ravichandran Ashwin', 'Bishan Singh Bedi'],
            answer: 1,
            explanation: 'Kapil Dev took 72 Test wickets in 17 matches in 1979 at an average of 20.91, the Indian national record for a calendar year.'
        },
        {
            id: 'sports_hard_05',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In what year was the first ever international cricket match played, contested between the United States and Canada in New York?',
            options: ['1844', '1877', '1882', '1896'],
            answer: 0,
            explanation: 'The historic match was played on September 24-26, 1844, at the St George\'s Cricket Club in Bloomingdale, Manhattan, Canada winning by 23 runs.'
        },
        {
            id: 'sports_hard_06',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first bowler in Men\'s Test cricket history to reach the milestone of 500 career Test wickets?',
            options: ['Shane Warne', 'Richard Hadlee', 'Courtney Walsh', 'Glenn McGrath'],
            answer: 2,
            explanation: 'West Indies fast bowler Courtney Walsh became the first to reach 500 Test wickets against South Africa in Port Elizabeth on March 19, 2001.'
        },
        {
            id: 'sports_hard_07',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which two Indian batters shared a record 376-run fifth-wicket partnership after following on against Australia at Eden Gardens in 2001?',
            options: ['Sachin Tendulkar and Sourav Ganguly', 'VVS Laxman and Rahul Dravid', 'Rahul Dravid and Sourav Ganguly', 'Virender Sehwag and Sachin Tendulkar'],
            answer: 1,
            explanation: 'VVS Laxman (281) and Rahul Dravid (180) batted through the entire fourth day without losing a wicket, orchestrating one of Test cricket\'s greatest comebacks.'
        },
        {
            id: 'sports_hard_08',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which rare form of dismissal in cricket occurs if an incoming batter is not ready to receive the ball within the allotted time limit (now 2 minutes in Tests/ODIs)?',
            options: ['Hit the ball twice', 'Timed out', 'Obstructing the field', 'Handled the ball'],
            answer: 1,
            explanation: 'Sri Lanka\'s Angelo Mathews became the first player in international cricket history to be dismissed "timed out" against Bangladesh in the 2023 World Cup.'
        },
        {
            id: 'sports_hard_09',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the captain of the Indian cricket team on its historic 1971 Test series victories in both the West Indies and England?',
            options: ['Mansoor Ali Khan Pataudi', 'Ajit Wadekar', 'Sunil Gavaskar', 'Chandu Borde'],
            answer: 1,
            explanation: 'Ajit Wadekar led India to landmark back-to-back overseas Test series triumphs against Gary Sobers\' West Indies (1-0) and Ray Illingworth\'s England (1-0) in 1971.'
        },
        {
            id: 'sports_hard_10',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'What is the highest successful fourth-innings run chase in Test cricket history (418/7)?',
            options: ['India vs West Indies at Port of Spain in 1976', "West Indies vs Australia at St John's, Antigua in 2003", 'South Africa vs Australia at Perth in 2008', 'England vs Australia at Headingley in 2019'],
            answer: 1,
            explanation: 'West Indies chased down 418 against Steve Waugh\'s Australia at the Antigua Recreation Ground in May 2003, propelled by centuries from Shivnarine Chanderpaul and Ramnaresh Sarwan.'
        },
        {
            id: 'sports_hard_11',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first Indian woman cricketer to score a double century in Women\'s Test cricket (214 against England in 2002)?',
            options: ['Jhulan Goswami', 'Mithali Raj', 'Harmanpreet Kaur', 'Smriti Mandhana'],
            answer: 1,
            explanation: 'At age 19, Mithali Raj scored 214 off 407 balls in the second Test against England at Taunton in August 2002, then the highest score in Women\'s Test history.'
        },
        {
            id: 'sports_hard_12',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which English umpire stood in a record 128 Test matches before retiring in 2004, renowned for his quirky habits like the "crooked finger" dismissal?',
            options: ['Dickie Bird', 'David Shepherd', 'Aleem Dar', 'Steve Bucknor'],
            answer: 1,
            explanation: 'David Shepherd was famous for hopping on one leg on scores of 111 (the Nelson) and umpired in three consecutive World Cup finals (1996, 1999, 2003).'
        },
        {
            id: 'sports_hard_13',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In the 1999 ICC Cricket World Cup, who was involved in the dramatic last-over run out that produced the tied semi-final between Australia and South Africa at Edgbaston?',
            options: ['Lance Klusener and Allan Donald', 'Herschelle Gibbs and Jonty Rhodes', 'Jacques Kallis and Mark Boucher', 'Shaun Pollock and Daryll Cullinan'],
            answer: 0,
            explanation: 'With 1 run needed off 4 balls, a mix-up between Lance Klusener and Allan Donald led to Donald being run out, sending Australia to the final on superior Super Six tiebreaker.'
        },
        {
            id: 'sports_hard_14',
            category: 'Sports',
            topic: 'Football',
            difficulty: 'hard',
            question: 'Which country won the inaugural FIFA Men\'s World Cup tournament held in 1930, defeating Argentina 4-2 in the final in Montevideo?',
            options: ['Brazil', 'Uruguay', 'Italy', 'Germany'],
            answer: 1,
            explanation: 'Uruguay hosted and won the first World Cup in 1930 at the Estadio Centenario, crowned under the guidance of Alberto Suppici.'
        },
        {
            id: 'sports_hard_15',
            category: 'Sports',
            topic: 'Hockey',
            difficulty: 'hard',
            question: 'After a 41-year medal drought, which medal did the Indian Men\'s Field Hockey team win at the Tokyo 2020 Olympics by defeating Germany 5-4?',
            options: ['Gold medal', 'Silver medal', 'Bronze medal', 'Fourth place diploma'],
            answer: 2,
            explanation: 'Led by Manpreet Singh and goalkeeper PR Sreejesh, India won the bronze medal in August 2021, their first hockey medal since gold at Moscow 1980.'
        },
        {
            id: 'sports_hard_16',
            category: 'Sports',
            topic: 'Olympics',
            difficulty: 'hard',
            question: 'In which city were the first modern Olympic Games held in 1896 under the leadership of Pierre de Coubertin?',
            options: ['Paris, France', 'Athens, Greece', 'London, United Kingdom', 'Rome, Italy'],
            answer: 1,
            explanation: 'The Panathenaic Stadium in Athens hosted the revival of the modern Olympic Games in April 1896 with athletes from 14 nations.'
        }
        ,
        // ====================================================================
        // EXPANDED CRICKET QUESTIONS - EASY (167 questions: cricket_easy_001 - cricket_easy_167)
        // ====================================================================
        {
            id: 'cricket_easy_001',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which national team won the inaugural ICC Men\'s T20 World Cup held in South Africa in 2007?',
            options: ['Pakistan', 'India', 'Australia', 'South Africa'],
            answer: 1,
            explanation: 'India won the inaugural 2007 ICC Men\'s T20 World Cup by defeating Pakistan by 5 runs in the final in Johannesburg under MS Dhoni\'s captaincy.'
        },
        {
            id: 'cricket_easy_002',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Against which bowler did Yuvraj Singh famously hit six consecutive sixes in an over during the 2007 T20 World Cup?',
            options: ['James Anderson', 'Stuart Broad', 'Andrew Flintoff', 'Brett Lee'],
            answer: 1,
            explanation: 'Yuvraj Singh struck six consecutive sixes in a single over off England\'s Stuart Broad in Durban during the 2007 ICC World Twenty20.'
        },
        {
            id: 'cricket_easy_003',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the captain of the Indian cricket team that won the ICC Men\'s Cricket World Cup in 2011?',
            options: ['Sachin Tendulkar', 'MS Dhoni', 'Rahul Dravid', 'Virat Kohli'],
            answer: 1,
            explanation: 'MS Dhoni captained India to their second ODI World Cup victory in 2011, sealing the final with an iconic winning six at Mumbai\'s Wankhede Stadium.'
        },
        {
            id: 'cricket_easy_004',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which male cricketer became the first in international history to score a double century in men\'s One Day Internationals (ODIs) in February 2010?',
            options: ['Virender Sehwag', 'Sachin Tendulkar', 'Rohit Sharma', 'Chris Gayle'],
            answer: 1,
            explanation: 'Sachin Tendulkar scored an unbeaten 200 against South Africa in Gwalior on February 24, 2010, becoming the first male player to hit an ODI double century.'
        },
        {
            id: 'cricket_easy_005',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the highest individual score by a batsman in One Day International cricket history, scored by Rohit Sharma against Sri Lanka in 2014?',
            options: ['237', '264', '219', '275'],
            answer: 1,
            explanation: 'Rohit Sharma smashed 264 runs off 173 deliveries against Sri Lanka at Eden Gardens, Kolkata, on November 13, 2014, setting the world record.'
        },
        {
            id: 'cricket_easy_006',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which franchise won the inaugural season of the Indian Premier League (IPL) in 2008?',
            options: ['Chennai Super Kings', 'Rajasthan Royals', 'Mumbai Indians', 'Kolkata Knight Riders'],
            answer: 1,
            explanation: 'Rajasthan Royals, captained and coached by Australian leg-spinner Shane Warne, won the inaugural IPL title in 2008 by defeating Chennai Super Kings.'
        },
        {
            id: 'cricket_easy_007',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country defeated New Zealand in the final at the MCG to win the 2015 ICC Men\'s Cricket World Cup?',
            options: ['India', 'Australia', 'South Africa', 'England'],
            answer: 1,
            explanation: 'Australia, captained by Michael Clarke, defeated New Zealand by 7 wickets in the 2015 ICC World Cup final at the Melbourne Cricket Ground.'
        },
        {
            id: 'cricket_easy_008',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which West Indian all-rounder hit four consecutive sixes in the final over against England to win the 2016 ICC Men\'s T20 World Cup?',
            options: ['Andre Russell', 'Carlos Brathwaite', 'Kieron Pollard', 'Daren Sammy'],
            answer: 1,
            explanation: 'Carlos Brathwaite struck four consecutive sixes off Ben Stokes in the final over at Eden Gardens, Kolkata, securing the 2016 T20 World Cup title.'
        },
        {
            id: 'cricket_easy_009',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country won their maiden ICC Men\'s Cricket World Cup title in 2019 following an unforgettable Super Over against New Zealand at Lord\'s?',
            options: ['Australia', 'England', 'India', 'South Africa'],
            answer: 1,
            explanation: 'England won their first men\'s 50-over World Cup in July 2019 at Lord\'s after both regular play and the Super Over ended in ties, winning on boundary countback.'
        },
        {
            id: 'cricket_easy_010',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which team defeated India in Southampton in June 2021 to become the inaugural ICC World Test Championship (WTC) winners?',
            options: ['England', 'New Zealand', 'Australia', 'South Africa'],
            answer: 1,
            explanation: 'New Zealand, captained by Kane Williamson, defeated India by 8 wickets in the inaugural ICC World Test Championship final at Southampton in June 2021.'
        },
        {
            id: 'cricket_easy_011',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country won the ICC Men\'s T20 World Cup in November 2022 by defeating Pakistan in the final at the Melbourne Cricket Ground (MCG)?',
            options: ['India', 'England', 'Australia', 'New Zealand'],
            answer: 1,
            explanation: 'England defeated Pakistan by 5 wickets in the 2022 T20 World Cup final at the MCG, with Ben Stokes scoring an unbeaten half-century.'
        },
        {
            id: 'cricket_easy_012',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was named Player of the Tournament at the 2023 ICC Men\'s Cricket World Cup after scoring a record 765 runs?',
            options: ['Rohit Sharma', 'Virat Kohli', 'Quinton de Kock', 'Travis Head'],
            answer: 1,
            explanation: 'Virat Kohli was named Player of the Tournament at the 2023 Cricket World Cup, finishing as the leading run-scorer with 765 runs including 3 centuries.'
        },
        {
            id: 'cricket_easy_013',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which team won the 2023 ICC Men\'s Cricket World Cup final by defeating host nation India at the Narendra Modi Stadium in Ahmedabad?',
            options: ['New Zealand', 'Australia', 'South Africa', 'England'],
            answer: 1,
            explanation: 'Australia defeated India by 6 wickets on November 19, 2023, in Ahmedabad to claim their sixth men\'s ODI World Cup title, led by Travis Head\'s 137.'
        },
        {
            id: 'cricket_easy_014',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'India won the 2024 ICC Men\'s T20 World Cup by defeating which country by 7 runs in the final in Bridgetown, Barbados?',
            options: ['England', 'South Africa', 'Australia', 'West Indies'],
            answer: 1,
            explanation: 'India defeated South Africa by 7 runs in the thrilling 2024 T20 World Cup final in Barbados on June 29, 2024, ending an 11-year ICC trophy drought.'
        },
        {
            id: 'cricket_easy_015',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was named the Player of the Match in the 2024 ICC Men\'s T20 World Cup final for his match-defining knock of 76 runs?',
            options: ['Rohit Sharma', 'Virat Kohli', 'Jasprit Bumrah', 'Hardik Pandya'],
            answer: 1,
            explanation: 'Virat Kohli was awarded Player of the Match in the 2024 T20 World Cup final for anchoring India\'s innings with a vital 76 off 59 balls.'
        },
        {
            id: 'cricket_easy_016',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which fast bowler was named Player of the Tournament in the 2024 ICC Men\'s T20 World Cup after taking 15 wickets with an economy under 4.2?',
            options: ['Arshdeep Singh', 'Jasprit Bumrah', 'Anrich Nortje', 'Kagiso Rabada'],
            answer: 1,
            explanation: 'Jasprit Bumrah was named Player of the Tournament in the 2024 T20 World Cup for his extraordinary bowling performance throughout the competition.'
        },
        {
            id: 'cricket_easy_017',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which franchise won the inaugural Women\'s Premier League (WPL) title in March 2023 under Harmanpreet Kaur\'s captaincy?',
            options: ['Delhi Capitals', 'Mumbai Indians', 'Royal Challengers Bangalore', 'UP Warriorz'],
            answer: 1,
            explanation: 'Mumbai Indians defeated Delhi Capitals by 7 wickets at Brabourne Stadium in Mumbai to win the inaugural 2023 Women\'s Premier League title.'
        },
        {
            id: 'cricket_easy_018',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which franchise won the 2024 Women\'s Premier League (WPL) title under the captaincy of Smriti Mandhana?',
            options: ['Mumbai Indians', 'Royal Challengers Bangalore', 'Delhi Capitals', 'Gujarat Giants'],
            answer: 1,
            explanation: 'Royal Challengers Bangalore won their maiden WPL championship in March 2024, defeating Delhi Capitals in the final at Arun Jaitley Stadium, Delhi.'
        },
        {
            id: 'cricket_easy_019',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the maximum number of reviews (DRS) a team is allowed per innings in a standard Twenty20 International match?',
            options: ['1', '2', '3', '4'],
            answer: 1,
            explanation: 'Under ICC playing regulations for T20Is, each team is allowed 2 unsuccessful DRS reviews per innings.'
        },
        {
            id: 'cricket_easy_020',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which cricket ground in Ahmedabad, India, is currently the largest cricket stadium in the world by seating capacity?',
            options: ['Eden Gardens', 'Narendra Modi Stadium', 'Melbourne Cricket Ground', 'Optus Stadium'],
            answer: 1,
            explanation: 'Narendra Modi Stadium in Ahmedabad has an official seating capacity of 132,000, making it the largest cricket venue on the globe.'
        },
        {
            id: 'cricket_easy_021',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'In which city is the famous Melbourne Cricket Ground (MCG) situated?',
            options: ['Sydney', 'Melbourne', 'Brisbane', 'Adelaide'],
            answer: 1,
            explanation: 'The historic Melbourne Cricket Ground (MCG) is located in Melbourne, Victoria, Australia.'
        },
        {
            id: 'cricket_easy_022',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Australian batsman scored a spectacular unbeaten 201 to chase down 292 against Afghanistan in the 2023 World Cup at Wankhede?',
            options: ['David Warner', 'Glenn Maxwell', 'Travis Head', 'Mitchell Marsh'],
            answer: 1,
            explanation: 'Battling severe physical cramps, Glenn Maxwell scored 201 not out off 128 balls to guide Australia from 91/7 to victory against Afghanistan.'
        },
        {
            id: 'cricket_easy_023',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Sri Lankan bowler took all 6 wickets in an over against England in Under-19 cricket, but holds the best ODI spell of 6/19 against India in a 2008 Asia Cup final?',
            options: ['Muttiah Muralitharan', 'Ajantha Mendis', 'Lasith Malinga', 'Chaminda Vaas'],
            answer: 1,
            explanation: 'Ajantha Mendis shocked India in the 2008 Asia Cup final with his \'carrom ball\', taking extraordinary figures of 6 for 13 to bowl Sri Lanka to victory.'
        },
        {
            id: 'cricket_easy_024',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which bowler took four wickets in four consecutive balls against South Africa in the 2007 Cricket World Cup in Guyana?',
            options: ['Muttiah Muralitharan', 'Lasith Malinga', 'Brett Lee', 'Shane Bond'],
            answer: 1,
            explanation: 'Lasith Malinga became the first bowler in international cricket to take 4 wickets in 4 consecutive balls during an ODI World Cup match against South Africa.'
        },
        {
            id: 'cricket_easy_025',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was India\'s head coach when the national team won the ICC Cricket World Cup in 2011?',
            options: ['John Wright', 'Gary Kirsten', 'Greg Chappell', 'Duncan Fletcher'],
            answer: 1,
            explanation: 'Former South African opening batsman Gary Kirsten served as head coach of the Indian team from 2008 through the 2011 World Cup triumph.'
        },
        {
            id: 'cricket_easy_026',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the head coach of the Indian men\'s cricket team during their 2024 ICC T20 World Cup title run?',
            options: ['Ravi Shastri', 'Rahul Dravid', 'Gautam Gambhir', 'Anil Kumble'],
            answer: 1,
            explanation: 'Rahul Dravid concluded his successful tenure as India\'s head coach by winning the 2024 T20 World Cup in Barbados.'
        },
        {
            id: 'cricket_easy_027',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which player holds the record for scoring the fastest half-century in ODI cricket history (off just 16 balls), set against the West Indies in 2015?',
            options: ['Shahid Afridi', 'AB de Villiers', 'Corey Anderson', 'Glenn Maxwell'],
            answer: 1,
            explanation: 'South Africa\'s AB de Villiers reached fifty in just 16 balls at Johannesburg in January 2015, on his way to the fastest ODI century in 31 balls.'
        },
        {
            id: 'cricket_easy_028',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who holds the record for the fastest century in One Day International cricket, reached in only 31 deliveries?',
            options: ['Corey Anderson', 'AB de Villiers', 'Chris Gayle', 'Shahid Afridi'],
            answer: 1,
            explanation: 'AB de Villiers scored a 31-ball century against the West Indies in Johannesburg in 2015, finishing with 149 off 44 balls.'
        },
        {
            id: 'cricket_easy_029',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman became the first player to hit 50 centuries in One Day International cricket history, surpassing Sachin Tendulkar in 2023?',
            options: ['Rohit Sharma', 'Virat Kohli', 'Shikhar Dhawan', 'KL Rahul'],
            answer: 1,
            explanation: 'Virat Kohli scored his historic 50th ODI century during the 2023 World Cup semi-final against New Zealand at Wankhede Stadium, Mumbai.'
        },
        {
            id: 'cricket_easy_030',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which cricket ground is internationally revered as the \'Home of Cricket\'?',
            options: ['The Oval', 'Lord\'s', 'Eden Gardens', 'Trent Bridge'],
            answer: 1,
            explanation: 'Lord\'s Cricket Ground in St John\'s Wood, London, owned by the Marylebone Cricket Club (MCC), is known worldwide as the Home of Cricket.'
        },
        {
            id: 'cricket_easy_031',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What award is given annually in the Indian Premier League to the player who finishes with the most runs in the tournament?',
            options: ['Purple Cap', 'Orange Cap', 'Golden Bat', 'Silver Shield'],
            answer: 1,
            explanation: 'The Orange Cap is awarded to the top run-scorer of each IPL season, introduced in the inaugural 2008 tournament.'
        },
        {
            id: 'cricket_easy_032',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What award is presented at the end of each IPL season to the tournament\'s leading wicket-taker?',
            options: ['Orange Cap', 'Purple Cap', 'Golden Ball', 'Green Cap'],
            answer: 1,
            explanation: 'The Purple Cap is presented to the bowler who captures the highest number of wickets across an IPL season.'
        },
        {
            id: 'cricket_easy_033',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which IPL franchise won back-to-back titles in the 2010 and 2011 seasons under captain MS Dhoni?',
            options: ['Mumbai Indians', 'Chennai Super Kings', 'Kolkata Knight Riders', 'Royal Challengers Bangalore'],
            answer: 1,
            explanation: 'Chennai Super Kings won their first two IPL titles consecutively in 2010 and 2011, both under MS Dhoni\'s leadership.'
        },
        {
            id: 'cricket_easy_034',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which national team won the ICC Men\'s Champions Trophy in England in 2013 by defeating the hosts by 5 runs in a rain-reduced final?',
            options: ['Sri Lanka', 'India', 'Pakistan', 'South Africa'],
            answer: 1,
            explanation: 'India, captained by MS Dhoni, defeated England by 5 runs in a 20-overs-a-side match at Edgbaston, Birmingham, to win the 2013 Champions Trophy.'
        },
        {
            id: 'cricket_easy_035',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country defeated India by 180 runs in the final at The Oval to win the 2017 ICC Champions Trophy?',
            options: ['Australia', 'Pakistan', 'England', 'Sri Lanka'],
            answer: 1,
            explanation: 'Pakistan, captained by Sarfaraz Ahmed and powered by Fakhar Zaman\'s 114, defeated India in the 2017 Champions Trophy final.'
        },
        {
            id: 'cricket_easy_036',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'In a standard One Day International match, how many fielders are permitted outside the 30-yard fielding circle during the mandatory Powerplay (overs 1 to 10)?',
            options: ['2', '3', '4', '5'],
            answer: 0,
            explanation: 'During the first 10 overs (Powerplay 1) of a men\'s ODI, only 2 fielders are allowed outside the 30-yard fielding circle.'
        },
        {
            id: 'cricket_easy_037',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the penalty awarded to the batting side when a bowler delivers a front-foot No Ball in international white-ball cricket?',
            options: ['1 run and an extra ball only', '1 run, an extra ball, and a Free Hit', '2 runs and a Free Hit', '4 runs'],
            answer: 1,
            explanation: 'A front-foot no ball awards 1 penalty run, requires the delivery to be re-bowled, and grants a Free Hit on the subsequent legal delivery.'
        },
        {
            id: 'cricket_easy_038',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'On a Free Hit delivery in limited-overs cricket, which of the following is one of the few legal ways a batsman can be dismissed?',
            options: ['Caught', 'Bowled', 'Run Out', 'Leg Before Wicket (LBW)'],
            answer: 2,
            explanation: 'A batsman cannot be dismissed caught, bowled, or LBW off a Free Hit, but can be dismissed Run Out, Obstructing the Field, or Hit the Ball Twice.'
        },
        {
            id: 'cricket_easy_039',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which West Indian batsman hit 175 not out off 66 balls for Royal Challengers Bangalore against Pune Warriors India in IPL 2013?',
            options: ['Kieron Pollard', 'Chris Gayle', 'Andre Russell', 'Dwayne Bravo'],
            answer: 1,
            explanation: 'Chris Gayle\'s 175 not out at Bengaluru in 2013 remains the highest individual score in the history of T20 cricket, featuring 17 sixes.'
        },
        {
            id: 'cricket_easy_040',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the first captain to lead Mumbai Indians to an IPL championship, winning their first title in 2013?',
            options: ['Sachin Tendulkar', 'Rohit Sharma', 'Harbhajan Singh', 'Ricky Ponting'],
            answer: 1,
            explanation: 'Rohit Sharma took over Mumbai Indians\' captaincy midway through the 2013 season and led them to victory over Chennai Super Kings in the final.'
        },
        {
            id: 'cricket_easy_041',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country won the ICC Men\'s T20 World Cup in 2010 held in the West Indies, captained by Paul Collingwood?',
            options: ['Australia', 'England', 'West Indies', 'India'],
            answer: 1,
            explanation: 'England defeated Australia by 7 wickets in Bridgetown, Barbados, to win the 2010 Men\'s T20 World Cup, marking their first ICC global trophy.'
        },
        {
            id: 'cricket_easy_042',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Caribbean captain led the West Indies men\'s team to two ICC T20 World Cup titles, in 2012 and 2016?',
            options: ['Chris Gayle', 'Daren Sammy', 'Brian Lara', 'Jason Holder'],
            answer: 1,
            explanation: 'Daren Sammy holds the distinction of captaining the West Indies to two ICC Men\'s T20 World Cup titles (Sri Lanka 2012 and India 2016).'
        },
        {
            id: 'cricket_easy_043',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which player holds the record for scoring the most runs in a single IPL season, amassing 973 runs in the 2016 edition?',
            options: ['David Warner', 'Virat Kohli', 'Jos Buttler', 'Shubman Gill'],
            answer: 1,
            explanation: 'Virat Kohli scored a record-breaking 973 runs for Royal Challengers Bangalore in IPL 2016, including four centuries in a single season.'
        },
        {
            id: 'cricket_easy_044',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which national women\'s cricket team won six consecutive ICC Women\'s T20 World Cup titles between 2010 and 2023?',
            options: ['England', 'Australia', 'India', 'New Zealand'],
            answer: 1,
            explanation: 'Australia has dominated women\'s cricket, winning Women\'s T20 World Cup tournaments in 2010, 2012, 2014, 2018, 2020, and 2023.'
        },
        {
            id: 'cricket_easy_045',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What colour ball is used in international Day-Night Test cricket matches to ensure optimum visibility under stadium floodlights?',
            options: ['Red', 'Pink', 'White', 'Yellow'],
            answer: 1,
            explanation: 'Pink balls are utilized in Day-Night Test matches because they provide the necessary visibility under artificial floodlights while retaining durability.'
        },
        {
            id: 'cricket_easy_046',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Between which two countries was the very first day-night Test match played in November 2015 at the Adelaide Oval?',
            options: ['England and Australia', 'Australia and New Zealand', 'India and Bangladesh', 'South Africa and Australia'],
            answer: 1,
            explanation: 'The first official day-night Test match took place between Australia and New Zealand at Adelaide Oval, Adelaide, from November 27 to 29, 2015.'
        },
        {
            id: 'cricket_easy_047',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian bowler took 7 wickets for 57 runs against New Zealand in the 2023 ICC World Cup semi-final at Mumbai?',
            options: ['Jasprit Bumrah', 'Mohammed Shami', 'Kuldeep Yadav', 'Ravindra Jadeja'],
            answer: 1,
            explanation: 'Mohammed Shami recorded the best bowling figures by an Indian in ODI World Cup history (7/57) to fire India into the 2023 final.'
        },
        {
            id: 'cricket_easy_048',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which wicketkeeper-batsman captained the Kolkata Knight Riders to their first two IPL championships in 2012 and 2014?',
            options: ['Dinesh Karthik', 'Gautam Gambhir', 'Robin Uthappa', 'Brendon McCullum'],
            answer: 1,
            explanation: 'Gautam Gambhir captained Kolkata Knight Riders to victory in the 2012 and 2014 Indian Premier League finals.'
        },
        {
            id: 'cricket_easy_049',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which franchise won the 2024 Indian Premier League (IPL) title by defeating Sunrisers Hyderabad in Chennai?',
            options: ['Chennai Super Kings', 'Kolkata Knight Riders', 'Rajasthan Royals', 'Gujarat Titans'],
            answer: 1,
            explanation: 'Kolkata Knight Riders, captained by Shreyas Iyer with mentor Gautam Gambhir, won the 2024 IPL title by defeating SRH in the final.'
        },
        {
            id: 'cricket_easy_050',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the term for a bowler dismissing three batsmen with three consecutive legal deliveries?',
            options: ['Maiden', 'Hat-trick', 'Five-for', 'Brace'],
            answer: 1,
            explanation: 'A hat-trick occurs when a bowler takes three wickets with three consecutive deliveries in the same match.'
        },
        {
            id: 'cricket_easy_051',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the captain of the Australian team that defeated India in London to win the 2023 ICC World Test Championship final?',
            options: ['Steve Smith', 'Pat Cummins', 'Tim Paine', 'David Warner'],
            answer: 1,
            explanation: 'Pat Cummins captained Australia to their first ICC World Test Championship mace, defeating India by 209 runs at The Oval in June 2023.'
        },
        {
            id: 'cricket_easy_052',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which New Zealand left-arm spinner became only the third bowler in Test history to take all 10 wickets in an innings, achieved against India in Mumbai in 2021?',
            options: ['Daniel Vettori', 'Ajaz Patel', 'Mitchell Santner', 'Ish Sodhi'],
            answer: 1,
            explanation: 'Ajaz Patel took 10 for 119 in December 2021 at Wankhede Stadium, joining Jim Laker (1956) and Anil Kumble (1999) in the elite 10-wicket club.'
        },
        {
            id: 'cricket_easy_053',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman scored the fastest double hundred in One Day International history (off 126 balls) against Bangladesh in Chattogram in 2022?',
            options: ['Rohit Sharma', 'Ishan Kishan', 'Shubman Gill', 'Yashasvi Jaiswal'],
            answer: 1,
            explanation: 'Ishan Kishan brought up his double century in just 126 balls on December 10, 2022, in Bangladesh, setting the world record for the fastest 200 in ODIs.'
        },
        {
            id: 'cricket_easy_054',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which English batsman famously anchored an incredible one-wicket comeback victory against Australia at Headingley during the 2019 Ashes?',
            options: ['Joe Root', 'Ben Stokes', 'Jos Buttler', 'Jonny Bairstow'],
            answer: 1,
            explanation: 'Ben Stokes scored a heroic unbeaten 135 to guide England to a dramatic one-wicket win alongside number 11 Jack Leach at Headingley in August 2019.'
        },
        {
            id: 'cricket_easy_055',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the name of the prestigious bilateral Test cricket series contested between Australia and England?',
            options: ['Border-Gavaskar Trophy', 'The Ashes', 'Wisden Trophy', 'Basil D\'Oliveira Trophy'],
            answer: 1,
            explanation: 'The Ashes is the historic biennial Test cricket series played between Australia and England, originating in 1882.'
        },
        {
            id: 'cricket_easy_056',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which bilateral Test cricket trophy is contested exclusively between India and Australia?',
            options: ['The Ashes', 'Border-Gavaskar Trophy', 'Anthony de Mello Trophy', 'Freedom Trophy'],
            answer: 1,
            explanation: 'The Border-Gavaskar Trophy is named after Australian legend Allan Border and Indian batting maestro Sunil Gavaskar.'
        },
        {
            id: 'cricket_easy_057',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian cricket venue in Kolkata is famous for housing the historic bell rung before the start of each match?',
            options: ['Wankhede Stadium', 'Eden Gardens', 'M. Chinnaswamy Stadium', 'Feroz Shah Kotla'],
            answer: 1,
            explanation: 'Eden Gardens in Kolkata is one of the world\'s most iconic cricket arenas, famous for its passionate crowd and traditional match-opening bell.'
        },
        {
            id: 'cricket_easy_058',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which stadium in Mumbai hosted the final of the 2011 ICC Cricket World Cup?',
            options: ['Brabourne Stadium', 'Wankhede Stadium', 'DY Patil Stadium', 'Gymkhana Ground'],
            answer: 1,
            explanation: 'Wankhede Stadium was the venue where India defeated Sri Lanka on April 2, 2011, to claim their second World Cup title.'
        },
        {
            id: 'cricket_easy_059',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country won the ICC Women\'s T20 World Cup in October 2024 held in the United Arab Emirates?',
            options: ['South Africa', 'New Zealand', 'Australia', 'West Indies'],
            answer: 1,
            explanation: 'New Zealand defeated South Africa by 32 runs in the final in Dubai on October 20, 2024, to win their first Women\'s T20 World Cup.'
        },
        {
            id: 'cricket_easy_060',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who captained the New Zealand women\'s team to their maiden ICC Women\'s T20 World Cup championship in 2024?',
            options: ['Suzie Bates', 'Sophie Devine', 'Amelia Kerr', 'Lea Tahuhu'],
            answer: 1,
            explanation: 'Sophie Devine led the White Ferns to victory in the 2024 Women\'s T20 World Cup in Dubai.'
        },
        {
            id: 'cricket_easy_061',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was named the Player of the Tournament and Player of the Final at the 2024 ICC Women\'s T20 World Cup?',
            options: ['Laura Wolvaardt', 'Amelia Kerr', 'Anneke Bosch', 'Marizanne Kapp'],
            answer: 1,
            explanation: 'New Zealand all-rounder Amelia Kerr took 15 wickets and scored key runs in the final to sweep both player awards at the 2024 tournament.'
        },
        {
            id: 'cricket_easy_062',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the maximum number of overs a single bowler can bowl in a full 50-over One Day International match?',
            options: ['8', '10', '12', '15'],
            answer: 1,
            explanation: 'Under standard ODI regulations, no single bowler may bowl more than one-fifth of the total scheduled overs, meaning a maximum of 10 overs.'
        },
        {
            id: 'cricket_easy_063',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the maximum number of overs one bowler is allowed to bowl in a standard 20-over T20 match?',
            options: ['3', '4', '5', '6'],
            answer: 1,
            explanation: 'In an uninterrupted 20-over match, each bowler is restricted to a maximum of 4 overs (one-fifth of 20).'
        },
        {
            id: 'cricket_easy_064',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'In cricket terminology, what is a delivery called when a bowler oversteps the bowling crease with their front foot?',
            options: ['Wide ball', 'No Ball', 'Dead Ball', 'Beamer'],
            answer: 1,
            explanation: 'When the bowler\'s front foot lands with no part grounded behind the popping crease, the umpire calls a No Ball.'
        },
        {
            id: 'cricket_easy_065',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which umpire technology term refers to tracking the predicted path of a cricket ball to verify LBW appeals?',
            options: ['Snickometer', 'Hawk-Eye / Ball Tracking', 'Hot Spot', 'Speed Gun'],
            answer: 1,
            explanation: 'Hawk-Eye (Ball Tracking) uses multiple high-frame cameras to calculate the trajectory and point of impact for LBW reviews.'
        },
        {
            id: 'cricket_easy_066',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which audio-detection sensor technology is used by third umpires to confirm faint edges onto the bat?',
            options: ['UltraEdge / Snicko', 'Hawk-Eye', 'PitchMap', 'RadarGun'],
            answer: 0,
            explanation: 'UltraEdge (and Snickometer) syncs sound waveforms recorded by stump microphones with slow-motion video frames to detect edges.'
        },
        {
            id: 'cricket_easy_067',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which batsman scored 100 international centuries across his career, the only cricketer in history to reach this landmark?',
            options: ['Ricky Ponting', 'Sachin Tendulkar', 'Virat Kohli', 'Jacques Kallis'],
            answer: 1,
            explanation: 'Sachin Tendulkar completed his historic 100th international century against Bangladesh in Mirpur on March 16, 2012 (51 in Tests, 49 in ODIs).'
        },
        {
            id: 'cricket_easy_068',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman scored a century on his Test debut against the West Indies in Dominica in July 2023, scoring 171?',
            options: ['Shubman Gill', 'Yashasvi Jaiswal', 'Sarfaraz Khan', 'Devdutt Padikkal'],
            answer: 1,
            explanation: 'Left-handed opener Yashasvi Jaiswal announced his Test arrival in July 2023 by scoring 171 runs against the West Indies in Roseau.'
        },
        {
            id: 'cricket_easy_069',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the captain of the Indian cricket team that secured a historic 2-1 Test series win in Australia in 2020-21 after the Gabba victory?',
            options: ['Virat Kohli', 'Ajinkya Rahane', 'Rohit Sharma', 'Cheteshwar Pujara'],
            answer: 1,
            explanation: 'Ajinkya Rahane took over as stand-in captain after Adelaide and guided an injury-depleted Indian squad to a historic series victory in Australia.'
        },
        {
            id: 'cricket_easy_070',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'At which Brisbane stadium did India breach Australia\'s 32-year undefeated streak to win the 2021 Border-Gavaskar Trophy?',
            options: ['Adelaide Oval', 'The Gabba', 'Sydney Cricket Ground', 'WACA Ground'],
            answer: 1,
            explanation: 'India chased down 328 runs on Day 5 at the Gabba (Brisbane Cricket Ground) in January 2021, handing Australia their first defeat there since 1988.'
        },
        {
            id: 'cricket_easy_071',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which young Indian wicketkeeper-batsman scored an unbeaten 89 on the final day at the Gabba to seal India\'s win in January 2021?',
            options: ['Sanju Samson', 'Rishabh Pant', 'Ishan Kishan', 'Wriddhiman Saha'],
            answer: 1,
            explanation: 'Rishabh Pant played a daring match-winning knock of 89 not out to steer India over the line on the final afternoon in Brisbane.'
        },
        {
            id: 'cricket_easy_072',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the cricket dismissal called when a batsman\'s wicket is put down by the wicketkeeper while outside their crease, without attempting a run?',
            options: ['Run Out', 'Stumped', 'Hit Wicket', 'Timed Out'],
            answer: 1,
            explanation: 'A stumping occurs when the batsman is out of their ground while not attempting a run and the wicketkeeper breaks the stumps with ball in hand.'
        },
        {
            id: 'cricket_easy_073',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian bowler is affectionately nicknamed the \'Yorker King\' for his toe-crushing yorkers in death overs?',
            options: ['Mohammed Shami', 'Jasprit Bumrah', 'Bhuvneshwar Kumar', 'Umesh Yadav'],
            answer: 1,
            explanation: 'Jasprit Bumrah\'s lethal accuracy and unorthodox sling-arm release have earned him widespread acclaim as the world\'s premier yorker specialist.'
        },
        {
            id: 'cricket_easy_074',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which English bowler took his 700th Test wicket in Dharamsala against India in March 2024, becoming only the third bowler to reach the mark?',
            options: ['Stuart Broad', 'James Anderson', 'Ben Stokes', 'Chris Woakes'],
            answer: 1,
            explanation: 'James Anderson became the first fast bowler in cricket history to capture 700 Test wickets, joining Muttiah Muralitharan and Shane Warne.'
        },
        {
            id: 'cricket_easy_075',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian off-spinner took his 500th Test wicket against England in Rajkot in February 2024?',
            options: ['Harbhajan Singh', 'Ravichandran Ashwin', 'Ravindra Jadeja', 'Axar Patel'],
            answer: 1,
            explanation: 'Ravichandran Ashwin dismissed Zak Crawley in Rajkot to become only the second Indian bowler after Anil Kumble to claim 500 Test wickets.'
        },
        {
            id: 'cricket_easy_076',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country won the ICC Men\'s T20 World Cup in 2021 held in the UAE and Oman, captained by Aaron Finch?',
            options: ['New Zealand', 'Australia', 'England', 'Pakistan'],
            answer: 1,
            explanation: 'Australia claimed their maiden Men\'s T20 World Cup championship in November 2021, defeating trans-Tasman rivals New Zealand in Dubai.'
        },
        {
            id: 'cricket_easy_077',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the boundary called when the cricket ball touches or crosses the boundary rope without bouncing on the field of play?',
            options: ['Four runs', 'Six runs', 'Eight runs', 'No Ball'],
            answer: 1,
            explanation: 'A hit that clears the boundary on the full without touching the playing area inside scores six runs.'
        },
        {
            id: 'cricket_easy_078',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which trophy is awarded to the champion franchise of the Indian Premier League?',
            options: ['Ranji Trophy', 'IPL Trophy', 'Duleep Trophy', 'Vijay Hazare Trophy'],
            answer: 1,
            explanation: 'The winners of the annual Indian Premier League tournament are awarded the coveted gold-and-silver IPL Trophy.'
        },
        {
            id: 'cricket_easy_079',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which franchise did Gujarat Titans defeat in the final to win the IPL in their debut season in 2022?',
            options: ['Chennai Super Kings', 'Rajasthan Royals', 'Lucknow Super Giants', 'Mumbai Indians'],
            answer: 1,
            explanation: 'Led by Hardik Pandya, debutant franchise Gujarat Titans defeated Rajasthan Royals by 7 wickets at Ahmedabad to win IPL 2022.'
        },
        {
            id: 'cricket_easy_080',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which team won the 2023 IPL final in a rain-affected thriller against Gujarat Titans in Ahmedabad?',
            options: ['Mumbai Indians', 'Chennai Super Kings', 'Kolkata Knight Riders', 'Royal Challengers Bangalore'],
            answer: 1,
            explanation: 'Chennai Super Kings defeated Gujarat Titans on the final ball via DLS method in Ahmedabad to clinch their fifth IPL title under MS Dhoni.'
        },
        {
            id: 'cricket_easy_081',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian all-rounder hit a 6 and a 4 off the final two deliveries to seal CSK\'s IPL 2023 championship victory?',
            options: ['Shivam Dube', 'Ravindra Jadeja', 'MS Dhoni', 'Deepak Chahar'],
            answer: 1,
            explanation: 'With 10 needed off the last 2 balls from Mohit Sharma, Ravindra Jadeja hit a straight six and a fine leg boundary to win the 2023 IPL title.'
        },
        {
            id: 'cricket_easy_082',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who holds the record for taking the most wickets in international cricket history (over 1,300 across Tests, ODIs, and T20Is)?',
            options: ['Shane Warne', 'Muttiah Muralitharan', 'Anil Kumble', 'James Anderson'],
            answer: 1,
            explanation: 'Sri Lankan spin wizard Muttiah Muralitharan finished his career with 800 Test wickets and 534 ODI wickets, totaling 1,347 international wickets.'
        },
        {
            id: 'cricket_easy_083',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which fast bowler became the first from India to take a hat-trick in an ICC Cricket World Cup match, achieved against Afghanistan in 2019?',
            options: ['Zaheer Khan', 'Mohammed Shami', 'Jasprit Bumrah', 'Bhuvneshwar Kumar'],
            answer: 1,
            explanation: 'Mohammed Shami defended 16 runs in the final over at Southampton in 2019 by taking a dramatic World Cup hat-trick.'
        },
        {
            id: 'cricket_easy_084',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the standard length of a regulation cricket pitch between the two sets of bowling stumps?',
            options: ['20 yards', '22 yards', '24 yards', '25 yards'],
            answer: 1,
            explanation: 'The Law of Cricket states that a cricket pitch is a rectangular area of the ground 22 yards (20.12 m) long and 10 ft (3.05 m) wide.'
        },
        {
            id: 'cricket_easy_085',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'In cricket terminology, what is a score of zero runs by a batsman called?',
            options: ['Maiden', 'Duck', 'Blob', 'Nil'],
            answer: 1,
            explanation: 'A batsman dismissed without scoring any runs is said to be dismissed for a \'duck\' (short for duck\'s egg).'
        },
        {
            id: 'cricket_easy_086',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which mathematical method is officially utilized by the ICC to calculate revised target scores in rain-interrupted limited-overs cricket matches?',
            options: ['VJD Method', 'Duckworth-Lewis-Stern (DLS) Method', 'Net Run Rate Method', 'Par Score System'],
            answer: 1,
            explanation: 'The Duckworth-Lewis-Stern (DLS) method is the standard statistical system used internationally to recalculate targets in rain-shortened matches.'
        },
        {
            id: 'cricket_easy_087',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the procedure called when a limited-overs cricket match ends in an exact tie and an extra one-over shootout is played to determine the winner?',
            options: ['Tie-break Over', 'Super Over', 'Golden Over', 'Bonus Over'],
            answer: 1,
            explanation: 'A Super Over consists of 6 deliveries per side with two wickets allowed, utilized worldwide to break ties in T20 and ODI cricket.'
        },
        {
            id: 'cricket_easy_088',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman scored a masterclass 82 not out to rescue India from 31/4 and defeat Pakistan at a packed MCG in the 2022 T20 World Cup?',
            options: ['Rohit Sharma', 'Virat Kohli', 'Suryakumar Yadav', 'Hardik Pandya'],
            answer: 1,
            explanation: 'Virat Kohli\'s iconic 82 not out off 53 balls, featuring twin straight sixes off Haris Rauf, guided India to an unforgettable 4-wicket win on Diwali eve.'
        },
        {
            id: 'cricket_easy_089',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman set the record for scoring the most centuries in a single ICC Cricket World Cup edition, hitting 5 hundreds in 2019?',
            options: ['Virat Kohli', 'Rohit Sharma', 'Shikhar Dhawan', 'KL Rahul'],
            answer: 1,
            explanation: 'Rohit Sharma notched centuries against South Africa, Pakistan, England, Bangladesh, and Sri Lanka to hit 5 centuries in the 2019 World Cup.'
        },
        {
            id: 'cricket_easy_090',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who scored the fastest century in Indian Premier League history (off only 30 deliveries) playing for RCB against Pune Warriors India in 2013?',
            options: ['AB de Villiers', 'Chris Gayle', 'Yusuf Pathan', 'Travis Head'],
            answer: 1,
            explanation: 'Chris Gayle reached his hundred in just 30 balls en route to his 175* at Bengaluru on April 23, 2013, setting the all-time IPL record.'
        },
        {
            id: 'cricket_easy_091',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which New Zealand opener smashed 158 not out in the very first match of the inaugural IPL season in April 2008 for KKR against RCB?',
            options: ['Stephen Fleming', 'Brendon McCullum', 'Ross Taylor', 'Martin Guptill'],
            answer: 1,
            explanation: 'Brendon McCullum set the tournament alight on opening night in Bengaluru on April 18, 2008, smashing 158 not out off 73 balls.'
        },
        {
            id: 'cricket_easy_092',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which New Zealand batsman hit an unbeaten 237 against the West Indies in the 2015 World Cup quarter-final in Wellington, the highest score in World Cup history?',
            options: ['Brendon McCullum', 'Martin Guptill', 'Kane Williamson', 'Ross Taylor'],
            answer: 1,
            explanation: 'Martin Guptill\'s 237 not out off 163 balls in Wellington stands as the highest individual score in ICC Men\'s Cricket World Cup history.'
        },
        {
            id: 'cricket_easy_093',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the first batsman to score a double century in an ICC Cricket World Cup match, scoring 215 against Zimbabwe in Canberra in 2015?',
            options: ['Rohit Sharma', 'Chris Gayle', 'Martin Guptill', 'David Warner'],
            answer: 1,
            explanation: 'Chris Gayle became the first cricketer to score a double ton in an ODI World Cup, scoring 215 off 147 balls on February 24, 2015.'
        },
        {
            id: 'cricket_easy_094',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the highest team total in men\'s One Day International history, scored by England against the Netherlands in Amstelveen in June 2022?',
            options: ['444/3', '481/6', '498/4', '512/3'],
            answer: 2,
            explanation: 'England smashed 498 for 4 against the Netherlands on June 17, 2022, featuring centuries from Phil Salt, Dawid Malan, and Jos Buttler.'
        },
        {
            id: 'cricket_easy_095',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which franchise scored 287 for 3 against Royal Challengers Bengaluru in April 2024 to set the highest team total in IPL history?',
            options: ['Kolkata Knight Riders', 'Sunrisers Hyderabad', 'Mumbai Indians', 'Chennai Super Kings'],
            answer: 1,
            explanation: 'Sunrisers Hyderabad posted a staggering 287/3 at the M. Chinnaswamy Stadium in Bengaluru on April 15, 2024, led by Travis Head\'s 102 off 41 balls.'
        },
        {
            id: 'cricket_easy_096',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which team achieved the highest successful run chase in T20 cricket history by chasing down 262 against KKR at Eden Gardens in IPL 2024?',
            options: ['Rajasthan Royals', 'Punjab Kings', 'Royal Challengers Bengaluru', 'Sunrisers Hyderabad'],
            answer: 1,
            explanation: 'Punjab Kings chased down Kolkata Knight Riders\' 261/6 in 18.4 overs with 8 wickets in hand on April 26, 2024, breaking the world T20 chase record.'
        },
        {
            id: 'cricket_easy_097',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian women\'s cricket legend retired in 2022 as the all-time leading run-scorer in women\'s One Day International cricket history with over 7,800 runs?',
            options: ['Jhulan Goswami', 'Mithali Raj', 'Anjum Chopra', 'Harmanpreet Kaur'],
            answer: 1,
            explanation: 'Mithali Raj represented India for 23 years, retiring with 7,805 ODI runs at an average of 50.68, the highest in women\'s cricket history.'
        },
        {
            id: 'cricket_easy_098',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which legendary Indian fast bowler retired in September 2022 at Lord\'s as the leading wicket-taker in women\'s One Day International history (255 wickets)?',
            options: ['Shikha Pandey', 'Jhulan Goswami', 'Pooja Vastrakar', 'Rumeli Dhar'],
            answer: 1,
            explanation: 'Jhulan Goswami finished her stellar career with 255 ODI wickets and over 350 international wickets across formats.'
        },
        {
            id: 'cricket_easy_099',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Australian women\'s captain led her nation to seven ICC global tournament victories (5 T20 World Cups, 2 ODI World Cups) before retiring in 2023?',
            options: ['Alyssa Healy', 'Meg Lanning', 'Belinda Clark', 'Rachael Heyhoe Flint'],
            answer: 1,
            explanation: 'Meg Lanning captained Australia to unmatched dominance, winning ICC trophies in 2014, 2018, 2020, 2022, and 2023.'
        },
        {
            id: 'cricket_easy_100',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Australian women\'s all-rounder became the first player (male or female) to reach the combined milestone of 1,000 runs and 100 wickets in T20 Internationals?',
            options: ['Ashleigh Gardner', 'Ellyse Perry', 'Sophie Molineux', 'Jess Jonassen'],
            answer: 1,
            explanation: 'Ellyse Perry reached this historic double in 2019, cementing her place as one of the greatest all-rounders in cricket history.'
        },
        {
            id: 'cricket_easy_101',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the name of the prestigious ICC annual trophy awarded to the Men\'s Cricketer of the Year?',
            options: ['Allan Border Medal', 'Sir Garfield Sobers Trophy', 'Sir Don Bradman Award', 'Colin Cowdrey Trophy'],
            answer: 1,
            explanation: 'The Sir Garfield Sobers Trophy is presented annually by the International Cricket Council to the overall top male cricketer.'
        },
        {
            id: 'cricket_easy_102',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the name of the prestigious ICC annual trophy awarded to the Women\'s Cricketer of the Year?',
            options: ['Belinda Clark Trophy', 'Rachael Heyhoe Flint Trophy', 'Betty Wilson Award', 'Karen Rolton Trophy'],
            answer: 1,
            explanation: 'The Rachael Heyhoe Flint Trophy honours the pioneer of women\'s World Cup cricket and is awarded to the top female player each year.'
        },
        {
            id: 'cricket_easy_103',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman is widely celebrated for his innovative 360-degree strokeplay and was ranked ICC Men\'s #1 T20I Batter for over a year?',
            options: ['Rishabh Pant', 'Suryakumar Yadav', 'Sanju Samson', 'Hardik Pandya'],
            answer: 1,
            explanation: 'Suryakumar Yadav\'s ability to hit boundaries behind square and all around the ground earned him the reputation as India\'s \'Mr. 360\'.'
        },
        {
            id: 'cricket_easy_104',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Afghan leg-spinner became the fastest bowler to take 100 wickets in Twenty20 International cricket in 2021?',
            options: ['Mujeeb Ur Rahman', 'Rashid Khan', 'Mohammad Nabi', 'Fazalhaq Farooqi'],
            answer: 1,
            explanation: 'Rashid Khan reached 100 T20I wickets in just 53 matches during the 2021 T20 World Cup, setting a global record.'
        },
        {
            id: 'cricket_easy_105',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which venue in Dharamsala, India, is famous for its stunning background view of the snow-capped Dhauladhar mountain range?',
            options: ['Feroz Shah Kotla', 'HPCA Stadium', 'PCA Stadium Mohali', 'Green Park Stadium'],
            answer: 1,
            explanation: 'The Himachal Pradesh Cricket Association (HPCA) Stadium in Dharamsala is renowned as one of the most scenic cricket venues in the world.'
        },
        {
            id: 'cricket_easy_106',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'In which city is the famous Kensington Oval, host of the 2007 ODI World Cup and 2024 T20 World Cup finals, located?',
            options: ['Kingston, Jamaica', 'Bridgetown, Barbados', 'Port of Spain, Trinidad', 'Georgetown, Guyana'],
            answer: 1,
            explanation: 'Kensington Oval is situated in Bridgetown, Barbados, and is one of the most storied venues in West Indian cricket history.'
        },
        {
            id: 'cricket_easy_107',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the term for a delivery bowled so wide outside the off or leg stump that it is judged by the umpire to be beyond the batsman\'s reasonable reach?',
            options: ['No Ball', 'Wide Ball', 'Dead Ball', 'Bouncer'],
            answer: 1,
            explanation: 'A Wide Ball adds one penalty run to the batting team\'s total and does not count as one of the six legal balls of the over.'
        },
        {
            id: 'cricket_easy_108',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the fielding position situated directly behind the batsman on the off-side, between the wicketkeeper and the gully?',
            options: ['Point', 'Slip', 'Mid-off', 'Cover'],
            answer: 1,
            explanation: 'The slip fielders stand adjacent to the wicketkeeper on the off-side to catch edged balls off the bat.'
        },
        {
            id: 'cricket_easy_109',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the cricket fielding position located on the off side, roughly midway between the batsman and the boundary, straight forward of the wicket?',
            options: ['Mid-on', 'Mid-off', 'Square Leg', 'Fine Leg'],
            answer: 1,
            explanation: 'Mid-off is positioned on the off side in front of the bowling crease to stop straight drives.'
        },
        {
            id: 'cricket_easy_110',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is an over in cricket in which the bowling side concedes exactly zero runs called?',
            options: ['Wicket over', 'Maiden over', 'Blank over', 'Clean over'],
            answer: 1,
            explanation: 'A maiden over is any completed over in which no runs (from the bat or extras) are conceded by the bowler.'
        },
        {
            id: 'cricket_easy_111',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian opening batsman scored a match-winning 97 in the final of the 2011 ICC Cricket World Cup against Sri Lanka?',
            options: ['Virender Sehwag', 'Gautam Gambhir', 'Sachin Tendulkar', 'Yuvraj Singh'],
            answer: 1,
            explanation: 'Gautam Gambhir anchored India\'s chase of 275 after early wickets, scoring an invaluable 97 runs off 122 balls.'
        },
        {
            id: 'cricket_easy_112',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was awarded Player of the Tournament in the 2011 ICC Cricket World Cup for his 362 runs and 15 wickets?',
            options: ['Sachin Tendulkar', 'Yuvraj Singh', 'Zaheer Khan', 'MS Dhoni'],
            answer: 1,
            explanation: 'Yuvraj Singh produced an all-round masterclass with bat and ball throughout the 2011 World Cup, winning four Man of the Match awards.'
        },
        {
            id: 'cricket_easy_113',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Australian left-arm fast bowler was named Player of the Tournament in the 2015 World Cup after claiming 22 wickets?',
            options: ['Mitchell Johnson', 'Mitchell Starc', 'Josh Hazlewood', 'Pat Cummins'],
            answer: 1,
            explanation: 'Mitchell Starc took 22 wickets at an astonishing average of 10.18 to lead Australia to the 2015 World Cup triumph.'
        },
        {
            id: 'cricket_easy_114',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which player holds the record for the most total runs scored in ICC Men\'s T20 World Cup tournament history?',
            options: ['Chris Gayle', 'Virat Kohli', 'Rohit Sharma', 'Mahela Jayawardene'],
            answer: 1,
            explanation: 'Virat Kohli holds the all-time record for the most runs in ICC Men\'s T20 World Cup history, exceeding 1,200 runs across multiple editions.'
        },
        {
            id: 'cricket_easy_115',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which player holds the record for hitting the most total sixes in international cricket across all three formats combined?',
            options: ['Chris Gayle', 'Rohit Sharma', 'Shahid Afridi', 'Brendon McCullum'],
            answer: 1,
            explanation: 'Rohit Sharma holds the world record for the most international sixes across Tests, ODIs, and T20Is, surpassing Chris Gayle\'s mark of 553.'
        },
        {
            id: 'cricket_easy_116',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Australian captain scored 149 runs off 104 balls in the rain-affected 2007 Cricket World Cup final against Sri Lanka in Barbados?',
            options: ['Ricky Ponting', 'Adam Gilchrist', 'Matthew Hayden', 'Michael Clarke'],
            answer: 1,
            explanation: 'Wicketkeeper Adam Gilchrist famously placed a squash ball inside his left glove and blasted 149 to win the 2007 World Cup final.'
        },
        {
            id: 'cricket_easy_117',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'In which Australian city is the famous Sydney Cricket Ground (SCG) situated?',
            options: ['Melbourne', 'Sydney', 'Perth', 'Canberra'],
            answer: 1,
            explanation: 'The Sydney Cricket Ground (SCG) is located in Moore Park, Sydney, New South Wales, Australia.'
        },
        {
            id: 'cricket_easy_118',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the standard maximum duration in days of a scheduled men\'s international Test cricket match?',
            options: ['3 days', '4 days', '5 days', '7 days'],
            answer: 2,
            explanation: 'Standard international Test matches are scheduled for a maximum of 5 days, consisting of minimum 90 overs per day.'
        },
        {
            id: 'cricket_easy_119',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which South African bowler took a famous hat-trick against England in the 2021 ICC Men\'s T20 World Cup in Sharjah?',
            options: ['Anrich Nortje', 'Kagiso Rabada', 'Tabraiz Shamsi', 'Lungi Ngidi'],
            answer: 1,
            explanation: 'Kagiso Rabada took a hat-trick in the final over against England in Sharjah in November 2021, dismissing Woakes, Morgan, and Jordan.'
        },
        {
            id: 'cricket_easy_120',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Australian cricketer scored 163 runs in the first innings of the 2023 World Test Championship final against India at The Oval?',
            options: ['Steve Smith', 'Travis Head', 'Marnus Labuschagne', 'David Warner'],
            answer: 1,
            explanation: 'Travis Head struck a blazing 163 off 174 deliveries to set up Australia\'s commanding first-innings total in the 2023 WTC final.'
        },
        {
            id: 'cricket_easy_121',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which team won the 2016 Indian Premier League title by defeating Royal Challengers Bangalore by 8 runs in the final in Bengaluru?',
            options: ['Kolkata Knight Riders', 'Sunrisers Hyderabad', 'Chennai Super Kings', 'Mumbai Indians'],
            answer: 1,
            explanation: 'Sunrisers Hyderabad, captained by David Warner and backed by Ben Cutting\'s all-round display, won their maiden IPL title in 2016.'
        },
        {
            id: 'cricket_easy_122',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which former Australian opening batsman captained Sunrisers Hyderabad to their 2016 IPL championship title?',
            options: ['Shane Watson', 'David Warner', 'Aaron Finch', 'Michael Hussey'],
            answer: 1,
            explanation: 'David Warner led Sunrisers Hyderabad from the front in 2016, scoring 848 runs in the tournament and guiding them to the trophy.'
        },
        {
            id: 'cricket_easy_123',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which West Indian all-rounder took the most wickets in IPL history during his career, winning two Purple Caps for CSK in 2013 and 2015?',
            options: ['Andre Russell', 'Dwayne Bravo', 'Sunil Narine', 'Kieron Pollard'],
            answer: 1,
            explanation: 'Dwayne Bravo was the first bowler to take over 180 IPL wickets, famously starring as Chennai Super Kings\' death-overs specialist.'
        },
        {
            id: 'cricket_easy_124',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian off-spinner took the first-ever hat-trick in Indian Premier League history playing for Chennai Super Kings in 2008?',
            options: ['Harbhajan Singh', 'Lakshmipathy Balaji', 'Amit Mishra', 'Makhaya Ntini'],
            answer: 1,
            explanation: 'Lakshmipathy Balaji claimed the inaugural IPL hat-trick on May 10, 2008, against Kings XI Punjab at Chepauk, Chennai.'
        },
        {
            id: 'cricket_easy_125',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which leg-spinner holds the record for taking three separate hat-tricks in Indian Premier League history (for DC, DGR, and SRH)?',
            options: ['Yuzvendra Chahal', 'Amit Mishra', 'Piyush Chawla', 'Rashid Khan'],
            answer: 1,
            explanation: 'Amit Mishra is the only bowler to take three IPL hat-tricks: for Delhi Daredevils (2008), Deccan Chargers (2011), and Sunrisers Hyderabad (2013).'
        },
        {
            id: 'cricket_easy_126',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the leading wicket-taker in the 2023 ICC Men\'s Cricket World Cup, finishing with 24 wickets in just 7 matches?',
            options: ['Jasprit Bumrah', 'Mohammed Shami', 'Adam Zampa', 'Dilshan Madushanka'],
            answer: 1,
            explanation: 'Mohammed Shami bagged 24 wickets at an average of 10.70 in the 2023 World Cup, including three five-wicket hauls.'
        },
        {
            id: 'cricket_easy_127',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the term for a batsman being given out because they took more than the allowed time to arrive at the crease and be ready to face a delivery?',
            options: ['Obstructing the field', 'Timed Out', 'Handled the ball', 'Retired out'],
            answer: 1,
            explanation: 'Law 40 (Timed Out) dictates that an incoming batter must be ready to face the ball within the stipulated time limit (typically 2 minutes).'
        },
        {
            id: 'cricket_easy_128',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Sri Lankan veteran became the first player in international cricket history to be dismissed \'Timed Out\' in a match against Bangladesh in 2023?',
            options: ['Kusal Perera', 'Angelo Mathews', 'Dhananjaya de Silva', 'Charith Asalanka'],
            answer: 1,
            explanation: 'Angelo Mathews was ruled Timed Out in Delhi during the 2023 World Cup after a broken helmet strap prevented him from taking strike in time.'
        },
        {
            id: 'cricket_easy_129',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Australian batsman became the first official concussion substitute in Test cricket history at Lord\'s in August 2019, replacing Steve Smith?',
            options: ['Travis Head', 'Marnus Labuschagne', 'Cameron Green', 'Marcus Harris'],
            answer: 1,
            explanation: 'Marnus Labuschagne came on as the first concussion sub after Steve Smith was struck on the neck by Jofra Archer during the 2019 Ashes Test at Lord\'s.'
        },
        {
            id: 'cricket_easy_130',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which team won the 2009 ICC Men\'s T20 World Cup in England by defeating Sri Lanka in the final at Lord\'s?',
            options: ['India', 'Pakistan', 'South Africa', 'West Indies'],
            answer: 1,
            explanation: 'Pakistan, captained by Younis Khan and starring Shahid Afridi\'s all-round heroics, won the 2009 T20 World Cup at Lord\'s.'
        },
        {
            id: 'cricket_easy_131',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was the captain of the Sri Lankan team that defeated India in Dhaka to win the 2014 ICC Men\'s T20 World Cup?',
            options: ['Kumar Sangakkara', 'Lasith Malinga', 'Mahela Jayawardene', 'Angelo Mathews'],
            answer: 1,
            explanation: 'Lasith Malinga captained Sri Lanka during the knockout stages of the 2014 T20 World Cup, lifting the trophy after beating India by 6 wickets.'
        },
        {
            id: 'cricket_easy_132',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which wicketkeeper-batsman scored a match-winning 52 not out in the final of the 2014 T20 World Cup, his final T20I match for Sri Lanka?',
            options: ['Tillakaratne Dilshan', 'Kumar Sangakkara', 'Dinesh Chandimal', 'Kusal Perera'],
            answer: 1,
            explanation: 'Kumar Sangakkara earned Player of the Match honours in his farewell T20I by scoring an unbeaten 52 to steer Sri Lanka to the 2014 title.'
        },
        {
            id: 'cricket_easy_133',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which ground in London hosted the final of the 2019 ICC Men\'s Cricket World Cup?',
            options: ['The Oval', 'Lord\'s', 'Edgbaston', 'Trent Bridge'],
            answer: 1,
            explanation: 'Lord\'s Cricket Ground in London was the historic stage for the tied 2019 World Cup final and the ensuing Super Over.'
        },
        {
            id: 'cricket_easy_134',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who bowled the decisive Super Over for England in the 2019 ICC Cricket World Cup final against New Zealand?',
            options: ['Mark Wood', 'Jofra Archer', 'Chris Woakes', 'Ben Stokes'],
            answer: 1,
            explanation: '24-year-old fast bowler Jofra Archer was entrusted by Eoin Morgan to bowl England\'s Super Over, successfully defending 15 runs on countback.'
        },
        {
            id: 'cricket_easy_135',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which English captain lifted the 2019 ICC Men\'s Cricket World Cup trophy at Lord\'s?',
            options: ['Joe Root', 'Eoin Morgan', 'Alastair Cook', 'Jos Buttler'],
            answer: 1,
            explanation: 'Eoin Morgan captained England through their white-ball revolution, culminating in the 2019 World Cup victory.'
        },
        {
            id: 'cricket_easy_136',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which South African-born English captain led England to their first men\'s ICC global trophy at the 2010 World Twenty20 in Barbados?',
            options: ['Kevin Pietersen', 'Paul Collingwood', 'Andrew Strauss', 'Michael Vaughan'],
            answer: 1,
            explanation: 'Paul Collingwood captained England to victory in the 2010 ICC World Twenty20, defeating Australia in the final.'
        },
        {
            id: 'cricket_easy_137',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was named Player of the Tournament in the 2010 ICC World Twenty20 after scoring 248 runs for champions England?',
            options: ['Craig Kieswetter', 'Kevin Pietersen', 'Eoin Morgan', 'Michael Lumb'],
            answer: 1,
            explanation: 'Kevin Pietersen\'s aggressive strokeplay at number three earned him Player of the Tournament honours in the 2010 tournament.'
        },
        {
            id: 'cricket_easy_138',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian stadium in Bengaluru is renowned for its high elevation, short boundaries, and high-scoring T20 matches?',
            options: ['Wankhede Stadium', 'M. Chinnaswamy Stadium', 'MA Chidambaram Stadium', 'Arun Jaitley Stadium'],
            answer: 1,
            explanation: 'The M. Chinnaswamy Stadium in Bengaluru is the home ground of Royal Challengers Bangalore, famous for prolific run-scoring.'
        },
        {
            id: 'cricket_easy_139',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Chennai cricket ground is traditionally referred to as Chepauk and serves as the fortress home of Chennai Super Kings?',
            options: ['Eden Gardens', 'MA Chidambaram Stadium', 'Brabourne Stadium', 'Green Park Stadium'],
            answer: 1,
            explanation: 'MA Chidambaram Stadium at Chepauk in Chennai is one of India\'s oldest and most famous venues, renowned for spin-friendly pitches.'
        },
        {
            id: 'cricket_easy_140',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the dismissive term in cricket when a batsman\'s wicket is struck and the bails are dislodged directly by the bowled ball?',
            options: ['Caught', 'Bowled', 'LBW', 'Run Out'],
            answer: 1,
            explanation: 'A batsman is out \'Bowled\' if their wicket is put down by a delivery delivered by the bowler.'
        },
        {
            id: 'cricket_easy_141',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What are the two small wooden crossbars that rest on top of the three upright cricket stumps called?',
            options: ['Pegs', 'Bails', 'Caps', 'Pins'],
            answer: 1,
            explanation: 'The bails are the two small wooden cylinders placed atop the three stumps that must be completely dislodged for a wicket to fall.'
        },
        {
            id: 'cricket_easy_142',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the minimum height of a cricket stump above the ground according to the official MCC Laws of Cricket?',
            options: ['24 inches', '28 inches', '30 inches', '32 inches'],
            answer: 1,
            explanation: 'According to Law 8 of the Laws of Cricket, the stumps must stand 28 inches (71.12 cm) above the playing surface.'
        },
        {
            id: 'cricket_easy_143',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman scored a century on his ODI debut against Zimbabwe in Harare in June 2016, scoring an unbeaten 100?',
            options: ['Rohit Sharma', 'KL Rahul', 'Shikhar Dhawan', 'Shreyas Iyer'],
            answer: 1,
            explanation: 'KL Rahul became the first Indian male cricketer to hit a hundred on One Day International debut, reaching 100* off 115 balls.'
        },
        {
            id: 'cricket_easy_144',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian pacer took 5 wickets for just 4 runs against Sri Lanka in the 2023 Asia Cup final in Colombo to bowl them out for 50?',
            options: ['Jasprit Bumrah', 'Mohammed Siraj', 'Mohammed Shami', 'Hardik Pandya'],
            answer: 1,
            explanation: 'Mohammed Siraj produced an astonishing spell of 6 for 21, including 4 wickets in a single over, in the 2023 Asia Cup final.'
        },
        {
            id: 'cricket_easy_145',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which country hosted the 2011 ICC Men\'s Cricket World Cup jointly with India and Bangladesh?',
            options: ['Pakistan', 'Sri Lanka', 'Nepal', 'United Arab Emirates'],
            answer: 1,
            explanation: 'The 2011 ICC Cricket World Cup was co-hosted across India, Sri Lanka, and Bangladesh, with the final held in Mumbai.'
        },
        {
            id: 'cricket_easy_146',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who scored the winning boundary for Australia in the final of the 2021 ICC Men\'s T20 World Cup in Dubai?',
            options: ['David Warner', 'Glenn Maxwell', 'Mitchell Marsh', 'Marcus Stoinis'],
            answer: 1,
            explanation: 'Glenn Maxwell hit the winning boundary off Tim Southee as Australia chased down 173 with 7 balls to spare to win the 2021 T20 World Cup.'
        },
        {
            id: 'cricket_easy_147',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who was named the Player of the Match in the 2021 ICC Men\'s T20 World Cup final for his match-winning 77 not out off 50 balls?',
            options: ['David Warner', 'Mitchell Marsh', 'Kane Williamson', 'Josh Hazlewood'],
            answer: 1,
            explanation: 'Mitchell Marsh blasted an unbeaten 77 to propel Australia to their target in the 2021 final against New Zealand.'
        },
        {
            id: 'cricket_easy_148',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which English left-arm all-rounder won both Player of the Match in the final and Player of the Tournament at the 2022 T20 World Cup?',
            options: ['Ben Stokes', 'Sam Curran', 'Moeen Ali', 'Chris Woakes'],
            answer: 1,
            explanation: 'Sam Curran took 3 for 12 in the final against Pakistan at the MCG and finished the 2022 tournament with 13 wickets at an economy of 6.52.'
        },
        {
            id: 'cricket_easy_149',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian spinner took a hat-trick in his very first ODI World Cup match against South Africa in 2019? No, who took an ODI hat-trick for India against Scotland in 2007?',
            options: ['Anil Kumble', 'Yuzvendra Chahal', 'Kuldeep Yadav', 'Harbhajan Singh'],
            answer: 2,
            explanation: 'Kuldeep Yadav became the first Indian bowler to take two international hat-tricks (against Australia in 2017 and West Indies in 2019).'
        },
        {
            id: 'cricket_easy_150',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Australian left-arm pacer took 27 wickets in the 2019 Cricket World Cup, breaking Glenn McGrath\'s record for most wickets in a single tournament?',
            options: ['Mitchell Johnson', 'Mitchell Starc', 'Pat Cummins', 'Jason Behrendorff'],
            answer: 1,
            explanation: 'Mitchell Starc claimed 27 wickets in 10 matches at an average of 18.59 during the 2019 World Cup in England.'
        },
        {
            id: 'cricket_easy_151',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which venue in London hosted the final of the 2023 ICC World Test Championship between Australia and India?',
            options: ['Lord\'s', 'The Oval', 'Headingley', 'Old Trafford'],
            answer: 1,
            explanation: 'The Kia Oval in Kennington, South London, hosted the June 2023 World Test Championship final.'
        },
        {
            id: 'cricket_easy_152',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which team won the 2020 Indian Premier League title in the United Arab Emirates, securing their fifth IPL trophy?',
            options: ['Chennai Super Kings', 'Mumbai Indians', 'Delhi Capitals', 'Sunrisers Hyderabad'],
            answer: 1,
            explanation: 'Mumbai Indians defeated Delhi Capitals by 5 wickets in Dubai on November 10, 2020, to clinch their fifth IPL title.'
        },
        {
            id: 'cricket_easy_153',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Who captained Mumbai Indians to all five of their IPL championships between 2013 and 2020?',
            options: ['Sachin Tendulkar', 'Rohit Sharma', 'Kieron Pollard', 'Harbhajan Singh'],
            answer: 1,
            explanation: 'Rohit Sharma led Mumbai Indians to victory in 2013, 2015, 2017, 2019, and 2020, becoming the first captain to win 5 IPL trophies.'
        },
        {
            id: 'cricket_easy_154',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman became the youngest player to score a double century in men\'s One Day International cricket in January 2023, scoring 208?',
            options: ['Ishan Kishan', 'Shubman Gill', 'Yashasvi Jaiswal', 'Prithvi Shaw'],
            answer: 1,
            explanation: 'Shubman Gill scored 208 against New Zealand in Hyderabad on January 18, 2023, at the age of 23 years and 132 days.'
        },
        {
            id: 'cricket_easy_155',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'What is the dismissive term when a batsman accidentally dislodges their own bails with their bat or body while playing a shot or setting off for a run?',
            options: ['Handled the ball', 'Hit Wicket', 'Obstructing the field', 'Stumped'],
            answer: 1,
            explanation: 'Law 35 states a batter is out \'Hit Wicket\' if their wicket is broken by their bat or person while preparing to receive or playing a ball.'
        },
        {
            id: 'cricket_easy_156',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian spinner took 4 wickets for 7 runs against England in Ahmedabad in 2021 in a pink-ball Test that finished within two days?',
            options: ['Ravichandran Ashwin', 'Axar Patel', 'Kuldeep Yadav', 'Ravindra Jadeja'],
            answer: 1,
            explanation: 'Axar Patel enjoyed a dream debut Test series, taking 11 wickets in the day-night Test at Ahmedabad to dismiss England for 112 and 81.'
        },
        {
            id: 'cricket_easy_157',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian stadium hosted the dramatic final of the 2024 Men\'s Indian Premier League?',
            options: ['Narendra Modi Stadium, Ahmedabad', 'MA Chidambaram Stadium, Chennai', 'Wankhede Stadium, Mumbai', 'Eden Gardens, Kolkata'],
            answer: 1,
            explanation: 'MA Chidambaram Stadium (Chepauk) in Chennai hosted the 2024 IPL final on May 26, 2024, where KKR defeated SRH.'
        },
        {
            id: 'cricket_easy_158',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which team won the 2018 ICC Under-19 Cricket World Cup in New Zealand under the captaincy of Prithvi Shaw and coaching of Rahul Dravid?',
            options: ['Australia', 'India', 'Pakistan', 'South Africa'],
            answer: 1,
            explanation: 'India defeated Australia by 8 wickets in Tauranga to win the 2018 U19 World Cup, with Manjot Kalra scoring an unbeaten century.'
        },
        {
            id: 'cricket_easy_159',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which player captained India to victory in the 2022 ICC Under-19 Cricket World Cup in the Caribbean?',
            options: ['Prithvi Shaw', 'Yash Dhull', 'Priyam Garg', 'Shaik Rasheed'],
            answer: 1,
            explanation: 'Yash Dhull captained the Indian U19 team to their fifth Under-19 World Cup title in 2022, defeating England in the final in Antigua.'
        },
        {
            id: 'cricket_easy_160',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'In which format of cricket did the ICC formally ban the application of saliva on the cricket ball in 2022 to maintain hygiene and safety?',
            options: ['Only T20s', 'Only ODIs', 'All formats of international cricket', 'Only Test cricket'],
            answer: 2,
            explanation: 'The ICC permanently banned the use of saliva to polish the cricket ball across all formats of international cricket in September 2022.'
        },
        {
            id: 'cricket_easy_161',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which fielding restriction circle in limited-overs cricket has a radius of 30 yards from the centre of each wicket?',
            options: ['Boundary rope', 'Infield / 30-yard circle', 'Crease line', 'Pitch corridor'],
            answer: 1,
            explanation: 'The 30-yard circle defines the boundary of the infield for powerplay fielding restrictions in ODIs and T20Is.'
        },
        {
            id: 'cricket_easy_162',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'How many players are on the field for the fielding side at any given moment during active play in a standard cricket match?',
            options: ['9', '10', '11', '12'],
            answer: 2,
            explanation: 'A fielding side consists of 11 active players on the field: 1 bowler, 1 wicketkeeper, and 9 fielders.'
        },
        {
            id: 'cricket_easy_163',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian batsman holds the record for scoring the fastest 50 in IPL history, reaching the milestone in just 13 balls for RR in 2023?',
            options: ['KL Rahul', 'Yashasvi Jaiswal', 'Pat Cummins', 'Yusuf Pathan'],
            answer: 1,
            explanation: 'Yashasvi Jaiswal struck fifty in just 13 deliveries against Kolkata Knight Riders at Eden Gardens on May 11, 2023.'
        },
        {
            id: 'cricket_easy_164',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which fast bowler captained Australia to victory in both the 2023 ICC World Test Championship final and the 2023 Cricket World Cup?',
            options: ['Mitchell Starc', 'Pat Cummins', 'Josh Hazlewood', 'Steve Smith'],
            answer: 1,
            explanation: 'Pat Cummins enjoyed a remarkable 2023 as captain, lifting the WTC mace at The Oval and the ODI World Cup trophy in Ahmedabad.'
        },
        {
            id: 'cricket_easy_165',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian women\'s opening batsman scored 83 off 32 balls against England in 2018 and captained RCB to their 2024 WPL title?',
            options: ['Harmanpreet Kaur', 'Smriti Mandhana', 'Shafali Verma', 'Jemimah Rodrigues'],
            answer: 1,
            explanation: 'Smriti Mandhana is one of the world\'s premier opening batters, named ICC Women\'s Cricketer of the Year twice (2018 and 2021).'
        },
        {
            id: 'cricket_easy_166',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which Indian teenage sensation became the youngest Indian cricketer to debut in a women\'s T20I at the age of 15 in 2019?',
            options: ['Smriti Mandhana', 'Shafali Verma', 'Richa Ghosh', 'Jemimah Rodrigues'],
            answer: 1,
            explanation: 'Hard-hitting opener Shafali Verma made her international T20 debut against South Africa in September 2019 aged just 15 years and 239 days.'
        },
        {
            id: 'cricket_easy_167',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'easy',
            question: 'Which national team did India defeat in Ahmedabad in October 2023 to extend their men\'s 50-over World Cup head-to-head record against them to 8-0?',
            options: ['Australia', 'Pakistan', 'Sri Lanka', 'Bangladesh'],
            answer: 1,
            explanation: 'India defeated Pakistan by 7 wickets in front of over 100,000 spectators at Ahmedabad on October 14, 2023, making it 8-0 in ODI World Cups.'
        },
        // ====================================================================
        // EXPANDED CRICKET QUESTIONS - MEDIUM (167 questions: cricket_med_001 - cricket_med_167)
        // ====================================================================
        {
            id: 'cricket_med_001',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which three Indian players hit the stumps in the historic bowl-out against Pakistan during the group stage of the 2007 ICC World Twenty20 in Durban?',
            options: ['Virender Sehwag, Harbhajan Singh, and Robin Uthappa', 'MS Dhoni, Yuvraj Singh, and Irfan Pathan', 'Virender Sehwag, Gautam Gambhir, and Sreesanth', 'Dinesh Karthik, Rohit Sharma, and RP Singh'],
            answer: 0,
            explanation: 'India won the bowl-out 3-0 after Sehwag, Harbhajan, and Uthappa all hit the target, while Pakistan\'s Yasir Arafat, Umar Gul, and Shahid Afridi missed.'
        },
        {
            id: 'cricket_med_002',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was the costliest player purchased in the inaugural 2008 Indian Premier League player auction, bought by Chennai Super Kings for $1.5 million?',
            options: ['Andrew Symonds', 'MS Dhoni', 'Sanath Jayasuriya', 'Ishant Sharma'],
            answer: 1,
            explanation: 'MS Dhoni was the headline signing of the inaugural IPL auction in February 2008, picked up by CSK as their marquee captain for $1.5 million.'
        },
        {
            id: 'cricket_med_003',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which young Indian swing bowler took 4 for 46 in the second final of the 2008 Commonwealth Bank Series in Brisbane to help India clinch the trophy?',
            options: ['Ishant Sharma', 'Praveen Kumar', 'Munaf Patel', 'Sreesanth'],
            answer: 1,
            explanation: 'Praveen Kumar dismissed Gilchrist, Ponting, and Clarke early on in Brisbane to seal India\'s historic 2-0 CB Series victory in Australia.'
        },
        {
            id: 'cricket_med_004',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Match in both the semi-final against South Africa and the final against Sri Lanka in Pakistan\'s 2009 T20 World Cup title triumph?',
            options: ['Umar Gul', 'Shahid Afridi', 'Younis Khan', 'Kamran Akmal'],
            answer: 1,
            explanation: 'Shahid Afridi produced match-winning half-centuries in both knockout matches (51 vs SA and 54* vs SL) at the 2009 ICC World Twenty20 in England.'
        },
        {
            id: 'cricket_med_005',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Australian batsman Michael Hussey struck an astonishing 60 not out off 24 deliveries in the 2010 T20 World Cup semi-final in St Lucia, hitting which bowler for 22 in the final over?',
            options: ['Mohammad Amir', 'Saeed Ajmal', 'Umar Gul', 'Shahid Afridi'],
            answer: 1,
            explanation: 'Hussey hit off-spinner Saeed Ajmal for 6, 6, 4, 6 in the final over to snatch an improbable victory from the jaws of defeat for Australia.'
        },
        {
            id: 'cricket_med_006',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Irish batsman scored a sensational 50-ball century (finishing with 113 off 63) to chase down England\'s 327 at Bengaluru in the 2011 World Cup?',
            options: ['William Porterfield', 'Kevin O\'Brien', 'Ed Joyce', 'Niall O\'Brien'],
            answer: 1,
            explanation: 'Kevin O\'Brien\'s 50-ball century against England on March 2, 2011, stood as the fastest century in World Cup history for twelve years.'
        },
        {
            id: 'cricket_med_007',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Pakistani left-arm pacer took 5 wickets for 46 runs against India in the high-voltage 2011 World Cup semi-final in Mohali?',
            options: ['Umar Gul', 'Wahab Riaz', 'Shoaib Akhtar', 'Junaid Khan'],
            answer: 1,
            explanation: 'Wahab Riaz dismantled India\'s middle order with 5 for 46, dismissing Sehwag, Kohli, Yuvraj, Dhoni, and Zaheer, though India still prevailed.'
        },
        {
            id: 'cricket_med_008',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Match in the 2012 ICC Men\'s T20 World Cup final in Colombo for his blistering 78 off 56 balls against Sri Lanka?',
            options: ['Chris Gayle', 'Marlon Samuels', 'Sunil Narine', 'Daren Sammy'],
            answer: 1,
            explanation: 'Marlon Samuels single-handedly revived the West Indies from 32/2 in 10 overs to 137/6, powering them to their first T20 World Cup title.'
        },
        {
            id: 'cricket_med_009',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which unheralded wicketkeeper-batsman scored 89 off 48 balls for KKR in the IPL 2012 final against CSK in Chennai to lead them to their first title?',
            options: ['Dinesh Karthik', 'Manvinder Bisla', 'Robin Uthappa', 'Wriddhiman Saha'],
            answer: 1,
            explanation: 'Manvinder Bisla replaced injured Laxmi Ratan Shukla and played the innings of his life, striking 8 fours and 5 sixes to chase down CSK\'s 190.'
        },
        {
            id: 'cricket_med_010',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who won the Golden Bat award as the highest run-scorer (363 runs) in India\'s victorious 2013 ICC Champions Trophy campaign in England?',
            options: ['Rohit Sharma', 'Shikhar Dhawan', 'Virat Kohli', 'Ravindra Jadeja'],
            answer: 1,
            explanation: 'Shikhar Dhawan was named Player of the Tournament and won the Golden Bat with two centuries and 363 runs at an average of 90.75.'
        },
        {
            id: 'cricket_med_011',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian all-rounder won the Golden Ball award for taking the most wickets (12 wickets at 12.83) in the 2013 ICC Champions Trophy?',
            options: ['Ravichandran Ashwin', 'Ravindra Jadeja', 'Bhuvneshwar Kumar', 'Ishant Sharma'],
            answer: 1,
            explanation: 'Ravindra Jadeja was also named Player of the Match in the rain-reduced final against England at Edgbaston for scoring 33* and taking 2/24.'
        },
        {
            id: 'cricket_med_012',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Sri Lankan veteran left-arm spinner recorded astonishing figures of 5 wickets for 3 runs against New Zealand in the 2014 T20 World Cup in Chattogram?',
            options: ['Ajantha Mendis', 'Rangana Herath', 'Sachithra Senanayake', 'Muttiah Muralitharan'],
            answer: 1,
            explanation: 'Rangana Herath dismantled New Zealand for just 60 runs to defend Sri Lanka\'s low total of 119 and propel them into the 2014 semi-finals.'
        },
        {
            id: 'cricket_med_013',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who scored a fighting century (115 not out off 55 balls) for Kings XI Punjab in the 2014 IPL final, becoming the first player to hit a ton in an IPL final?',
            options: ['Glenn Maxwell', 'Wriddhiman Saha', 'David Miller', 'Manan Vohra'],
            answer: 1,
            explanation: 'Wriddhiman Saha\'s magnificent 115* in Bengaluru remains one of the finest finals innings, although KKR chased down 200 in the final over.'
        },
        {
            id: 'cricket_med_014',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which leg-spinner hit the winning boundary off Parvinder Awana in the 20th over to secure KKR\'s second IPL title in 2014?',
            options: ['Sunil Narine', 'Piyush Chawla', 'Kuldeep Yadav', 'Brad Hogg'],
            answer: 1,
            explanation: 'Piyush Chawla pulled a short ball over backward point for four with three balls to spare to crown KKR champions in 2014.'
        },
        {
            id: 'cricket_med_015',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who hit Dale Steyn for a dramatic six off the penultimate ball of the semi-final in Auckland to send New Zealand into the 2015 World Cup final?',
            options: ['Brendon McCullum', 'Grant Elliott', 'Corey Anderson', 'Ross Taylor'],
            answer: 1,
            explanation: 'Johannesburg-born Grant Elliott scored 84 not out and struck a memorable six over wide long-on to seal New Zealand\'s four-wicket DLS win.'
        },
        {
            id: 'cricket_med_016',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In the 2016 T20 World Cup virtual quarter-final in Mohali, Virat Kohli scored an unforgettable 82* off 51 balls to knock out which team?',
            options: ['Pakistan', 'Australia', 'South Africa', 'West Indies'],
            answer: 1,
            explanation: 'Kohli\'s masterclass in running and boundary hitting helped India chase down 161 with five balls remaining against Steve Smith\'s Australia.'
        },
        {
            id: 'cricket_med_017',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian all-rounder scored 39* off 15 balls and took 2 for 35 for Sunrisers Hyderabad in their 8-run win over RCB in the 2016 IPL final?',
            options: ['Moises Henriques', 'Ben Cutting', 'Shane Watson', 'David Warner'],
            answer: 1,
            explanation: 'Ben Cutting was awarded Player of the Match in the 2016 final for his explosive late-order hitting and crucial wickets of Gayle and Rahul.'
        },
        {
            id: 'cricket_med_018',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In the 2017 ICC Champions Trophy final, Fakhar Zaman was caught behind off a Jasprit Bumrah delivery on 3 runs, but survived due to what infraction?',
            options: ['Waist-high full toss', 'Front-foot No Ball', 'Ball tampering penalty', 'Dead ball called'],
            answer: 1,
            explanation: 'Replays showed Bumrah had overstepped, giving Fakhar Zaman a reprieve; the opener went on to score 114 to power Pakistan to 338/4.'
        },
        {
            id: 'cricket_med_019',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian women\'s batsman played a historic knock of 171 not out off 115 balls against Australia in the 2017 ICC Women\'s World Cup semi-final in Derby?',
            options: ['Smriti Mandhana', 'Harmanpreet Kaur', 'Mithali Raj', 'Veda Krishnamurthy'],
            answer: 1,
            explanation: 'Harmanpreet Kaur struck 20 fours and 7 sixes in a breathtaking display of power-hitting that eliminated tournament favorites Australia.'
        },
        {
            id: 'cricket_med_020',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Tournament in India\'s victorious 2018 ICC Under-19 World Cup campaign, scoring 372 runs at an average of 124.00?',
            options: ['Prithvi Shaw', 'Shubman Gill', 'Shivam Mavi', 'Kamlesh Nagarkoti'],
            answer: 1,
            explanation: 'Shubman Gill scored a brilliant century in the semi-final against Pakistan and was named the top player of the 2018 U19 World Cup.'
        },
        {
            id: 'cricket_med_021',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Against which country did Rohit Sharma smash 140 runs off 113 balls at Old Trafford in Manchester during the 2019 ICC Cricket World Cup?',
            options: ['Australia', 'Pakistan', 'South Africa', 'England'],
            answer: 1,
            explanation: 'Rohit Sharma\'s elegant 140 led India to 336/5 and an emphatic 89-run DLS victory over traditional rivals Pakistan on June 16, 2019.'
        },
        {
            id: 'cricket_med_022',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Bangladesh all-rounder became the first player in World Cup history to score over 600 runs and take 10+ wickets in a single edition (in 2019)?',
            options: ['Mahmudullah', 'Shakib Al Hasan', 'Mehidy Hasan Miraz', 'Mushfiqur Rahim'],
            answer: 1,
            explanation: 'Shakib Al Hasan amassed 606 runs at an average of 86.57 and claimed 11 wickets with his left-arm spin in the 2019 World Cup.'
        },
        {
            id: 'cricket_med_023',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which West Indian all-rounder scored a heroic 101 off 82 balls against New Zealand in the 2019 World Cup, only to be caught by Trent Boult on the rope?',
            options: ['Andre Russell', 'Carlos Brathwaite', 'Shimron Hetmyer', 'Nicholas Pooran'],
            answer: 1,
            explanation: 'With 6 runs needed off 7 balls, Carlos Brathwaite went for a maximum but was caught millimeters inside the boundary rope by Boult in Manchester.'
        },
        {
            id: 'cricket_med_024',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In front of a record crowd of 86,174 at the MCG, who was named Player of the Match in the 2020 ICC Women\'s T20 World Cup final for her 75 off 39 balls?',
            options: ['Meg Lanning', 'Alyssa Healy', 'Beth Mooney', 'Megan Schutt'],
            answer: 1,
            explanation: 'Wicketkeeper-batter Alyssa Healy smashed 7 fours and 5 sixes in the final on International Women\'s Day 2020 as Australia defeated India.'
        },
        {
            id: 'cricket_med_025',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which New Zealand pace bowler was awarded Player of the Match in the inaugural 2021 ICC World Test Championship final, taking match figures of 7 for 61?',
            options: ['Trent Boult', 'Kyle Jamieson', 'Tim Southee', 'Neil Wagner'],
            answer: 1,
            explanation: 'Tall right-armer Kyle Jamieson took 5/31 in the first innings and dismissed Virat Kohli twice in the Southampton final.'
        },
        {
            id: 'cricket_med_026',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Pakistani fast bowler dismissed Rohit Sharma (LBW for 0) and KL Rahul (bowled) in his opening spell of the 2021 T20 World Cup clash in Dubai?',
            options: ['Haris Rauf', 'Shaheen Shah Afridi', 'Hasan Ali', 'Shadab Khan'],
            answer: 1,
            explanation: 'Shaheen Shah Afridi\'s devastating opening burst set up Pakistan\'s historic 10-wicket victory over India on October 24, 2021.'
        },
        {
            id: 'cricket_med_027',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Zimbabwe secured a historic 1-run upset victory over Pakistan at Perth in the 2022 T20 World Cup, driven by which all-rounder\'s spell of 3 for 25?',
            options: ['Craig Ervine', 'Sikandar Raza', 'Sean Williams', 'Blessing Muzarabani'],
            answer: 1,
            explanation: 'Sikandar Raza dismissed Shan Masood, Shadab Khan, and Haider Ali in quick succession to defend 130 runs in a thrilling finish.'
        },
        {
            id: 'cricket_med_028',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which 23-year-old New Zealand cricketer announced his arrival at the 2023 World Cup by scoring 578 runs and 3 centuries, including 123* on debut against England?',
            options: ['Glenn Phillips', 'Rachin Ravindra', 'Finn Allen', 'Devon Conway'],
            answer: 1,
            explanation: 'Wellington-born all-rounder Rachin Ravindra won the ICC Emerging Cricketer of the Year 2023 after a sensational breakout World Cup campaign.'
        },
        {
            id: 'cricket_med_029',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which South African wicketkeeper-batsman scored four centuries during the 2023 ICC World Cup in India before retiring from One Day Internationals?',
            options: ['Heinrich Klaasen', 'Quinton de Kock', 'Aiden Markram', 'David Miller'],
            answer: 1,
            explanation: 'Quinton de Kock scored hundreds against Sri Lanka, Australia, Bangladesh, and New Zealand, finishing with 591 runs in his final ODI tournament.'
        },
        {
            id: 'cricket_med_030',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which USA left-arm fast bowler defended 18 runs in a historic Super Over against Pakistan in Dallas during the 2024 ICC Men\'s T20 World Cup?',
            options: ['Ali Khan', 'Saurabh Netravalkar', 'Jasdeep Singh', 'Harmeet Singh'],
            answer: 1,
            explanation: 'Former India Under-19 player and software engineer Saurabh Netravalkar conceded just 13 runs to seal USA\'s monumental upset win.'
        },
        {
            id: 'cricket_med_031',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian bowler took back-to-back hat-tricks against Bangladesh and Afghanistan in the Super 8 stage of the 2024 ICC T20 World Cup?',
            options: ['Mitchell Starc', 'Pat Cummins', 'Adam Zampa', 'Josh Hazlewood'],
            answer: 1,
            explanation: 'Pat Cummins became the first bowler in T20 World Cup history to claim hat-tricks in two consecutive tournament matches in June 2024.'
        },
        {
            id: 'cricket_med_032',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who took the breathtaking boundary-line catch at long-off to dismiss David Miller in the final over of the 2024 Men\'s T20 World Cup final in Barbados?',
            options: ['Axar Patel', 'Suryakumar Yadav', 'Hardik Pandya', 'Ravindra Jadeja'],
            answer: 1,
            explanation: 'Suryakumar Yadav sprinted, caught the ball, tossed it in the air before stepping over the rope, and stepped back inside to complete the championship catch.'
        },
        {
            id: 'cricket_med_033',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which South African batter scored 74 not out off 48 balls in Dubai to eliminate defending champions Australia in the 2024 Women\'s T20 World Cup semi-final?',
            options: ['Laura Wolvaardt', 'Anneke Bosch', 'Tazmin Brits', 'Marizanne Kapp'],
            answer: 1,
            explanation: 'Anneke Bosch played a match-winning innings that ended Australia\'s 15-match T20 World Cup winning streak and sent South Africa into the final.'
        },
        {
            id: 'cricket_med_034',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which English all-rounder was named Player of the Tournament in the inaugural 2023 Women\'s Premier League (WPL), scoring 332 runs and taking 10 wickets for MI?',
            options: ['Sophie Ecclestone', 'Nat Sciver-Brunt', 'Hayley Matthews', 'Alice Capsey'],
            answer: 2,
            explanation: 'West Indian star Hayley Matthews won both the Purple Cap (16 wickets) and the Most Valuable Player award in the 2023 WPL for Mumbai Indians.'
        },
        {
            id: 'cricket_med_035',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian star took the best bowling figures in WPL history (6 wickets for 15 runs) playing for RCB against Mumbai Indians in Delhi in 2024?',
            options: ['Ashleigh Gardner', 'Ellyse Perry', 'Sophie Molineux', 'Georgia Wareham'],
            answer: 1,
            explanation: 'Ellyse Perry\'s devastating spell of 6/15 bowled Mumbai Indians out for 113, and she followed it up with 40* in the run chase.'
        },
        {
            id: 'cricket_med_036',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which young Indian off-spinner won the Purple Cap (13 wickets) in the 2024 Women\'s Premier League and took 4 for 12 in the final for RCB?',
            options: ['Deepti Sharma', 'Shreyanka Patil', 'Asha Sobhana', 'Radha Yadav'],
            answer: 1,
            explanation: '21-year-old Bengaluru local Shreyanka Patil spearheaded RCB\'s bowling attack to secure the 2024 WPL trophy.'
        },
        {
            id: 'cricket_med_037',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who became only the second Indian batsman after Virender Sehwag to score a triple century in Test cricket, scoring 303* against England in Chennai in 2016?',
            options: ['Virat Kohli', 'Karun Nair', 'Cheteshwar Pujara', 'Murali Vijay'],
            answer: 1,
            explanation: 'Karun Nair scored 303 not out in his third Test match as India declared on 759/7, their highest ever team total in Test history.'
        },
        {
            id: 'cricket_med_038',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian batsman faced 525 deliveries against Australia in Ranchi in March 2017, setting the record for the most balls faced by an Indian in a Test innings?',
            options: ['Rahul Dravid', 'Cheteshwar Pujara', 'VVS Laxman', 'Murali Vijay'],
            answer: 1,
            explanation: 'Cheteshwar Pujara scored 202 runs across 11 hours and 525 balls to secure a gritty draw in the third Test against Australia.'
        },
        {
            id: 'cricket_med_039',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which English paceman captured historic figures of 8 for 15 in just 9.3 overs on the first morning of the 2015 Trent Bridge Ashes Test to bowl Australia out for 60?',
            options: ['James Anderson', 'Stuart Broad', 'Steven Finn', 'Mark Wood'],
            answer: 1,
            explanation: 'Stuart Broad\'s lethal morning spell demolished Australia in just 18.3 overs, guiding England to reclaim the Ashes in August 2015.'
        },
        {
            id: 'cricket_med_040',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which West Indian batsman became the first player to score a fourth-innings double century on Test debut, hitting 210* to chase down 395 in Chattogram in 2021?',
            options: ['Nkrumah Bonner', 'Kyle Mayers', 'Jermaine Blackwood', 'Shai Hope'],
            answer: 1,
            explanation: 'Kyle Mayers produced one of the greatest fourth-innings performances in Test history, striking 20 fours and 7 sixes on debut.'
        },
        {
            id: 'cricket_med_041',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Sri Lankan spinner claimed 12 wickets on his Test debut (6/118 and 6/59) against Australia in Galle in July 2022?',
            options: ['Ramesh Mendis', 'Prabath Jayasuriya', 'Wanindu Hasaranga', 'Maheesh Theekshana'],
            answer: 1,
            explanation: '30-year-old left-arm spinner Prabath Jayasuriya spun Sri Lanka to an innings victory over Australia on debut in Galle.'
        },
        {
            id: 'cricket_med_042',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which young Indian opening batsman scored back-to-back double centuries (209 in Vizag and 214* in Rajkot) in the five-match Test series against England in 2024?',
            options: ['Shubman Gill', 'Yashasvi Jaiswal', 'Devdutt Padikkal', 'Sarfaraz Khan'],
            answer: 1,
            explanation: 'Yashasvi Jaiswal dominated the 2024 series with 712 runs, becoming only the third Indian after Vinod Kambli and Virat Kohli to hit consecutive Test double hundreds.'
        },
        {
            id: 'cricket_med_043',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'How many double centuries did Virat Kohli score in Test cricket during his tenure as captain of the Indian cricket team, a world record for any Test captain?',
            options: ['5', '7', '9', '11'],
            answer: 1,
            explanation: 'Virat Kohli scored 7 double centuries as Test captain between 2016 and 2019, surpassing Brian Lara\'s previous record of 5.'
        },
        {
            id: 'cricket_med_044',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'The revolutionary aggressive approach adopted by the England men\'s Test team in 2022 under coach Brendon McCullum and captain Ben Stokes is widely known by what moniker?',
            options: ['Total Cricket', 'Bazball', 'Smashball', 'PowerTest'],
            answer: 1,
            explanation: 'Coined by cricket writer Andrew Miller after McCullum\'s nickname \'Baz\', \'Bazball\' prioritizes positive scoring, aggressive declarations, and fearless play.'
        },
        {
            id: 'cricket_med_045',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'How many consecutive One Day International matches did the Australian women\'s cricket team win between March 2018 and September 2021, an all-time world record in cricket?',
            options: ['21', '26', '30', '34'],
            answer: 1,
            explanation: 'Led by Meg Lanning, Australia women won 26 consecutive ODIs, breaking Ricky Ponting\'s Australian men\'s record of 21 consecutive ODI wins.'
        },
        {
            id: 'cricket_med_046',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian wicketkeeper-batter smashed 170 off 138 deliveries against England in Christchurch in the 2022 ICC Women\'s Cricket World Cup final?',
            options: ['Meg Lanning', 'Alyssa Healy', 'Beth Mooney', 'Ellyse Perry'],
            answer: 1,
            explanation: 'Alyssa Healy\'s 170 is the highest individual score in any World Cup final (men\'s or women\'s), powering Australia to 356/5 and the title.'
        },
        {
            id: 'cricket_med_047',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Kolkata Knight Riders batsman hit five consecutive sixes off Yash Dayal in the final over against Gujarat Titans at Ahmedabad to win IPL 2023?',
            options: ['Andre Russell', 'Rinku Singh', 'Nitish Rana', 'Venkatesh Iyer'],
            answer: 1,
            explanation: 'Needing 28 runs off the final 5 balls, Rinku Singh accomplished one of cricket\'s most miraculous finishes, hitting five sixes in a row.'
        },
        {
            id: 'cricket_med_048',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In January 2024, India and Afghanistan played the first double Super Over in men\'s international cricket history at which venue?',
            options: ['Wankhede Stadium, Mumbai', 'M. Chinnaswamy Stadium, Bengaluru', 'Eden Gardens, Kolkata', 'Arun Jaitley Stadium, Delhi'],
            answer: 1,
            explanation: 'After the 20-over match and the first Super Over both ended tied in Bengaluru, India finally prevailed in the second Super Over.'
        },
        {
            id: 'cricket_med_049',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who became the most expensive player in IPL auction history when Kolkata Knight Riders bought him for â‚¹24.75 crore in December 2023 for the 2024 season?',
            options: ['Pat Cummins', 'Mitchell Starc', 'Sam Curran', 'Cameron Green'],
            answer: 1,
            explanation: 'Australian speedster Mitchell Starc broke all previous records when KKR secured him for â‚¹24.75 crore in the Dubai mini-auction.'
        },
        {
            id: 'cricket_med_050',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian pace bowler took 6 wickets for 19 runs against England at The Oval in July 2022 to bowl them out for 110, the best ODI figures by an Indian in England?',
            options: ['Mohammed Shami', 'Jasprit Bumrah', 'Bhuvneshwar Kumar', 'Prasidh Krishna'],
            answer: 1,
            explanation: 'Jasprit Bumrah\'s unplayable exhibition of seam and swing dismantled England\'s top order, earning India a 10-wicket victory.'
        },
        {
            id: 'cricket_med_051',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In January 2024, the shortest completed Test match in cricket history (by number of balls bowled, 642 balls) took place between South Africa and India at which ground?',
            options: ['SuperSport Park, Centurion', 'Newlands, Cape Town', 'Wanderers, Johannesburg', 'Kingsmead, Durban'],
            answer: 1,
            explanation: 'India won the Newlands Test in just 107 overs (642 deliveries) across five sessions, breaking a 92-year-old world record.'
        },
        {
            id: 'cricket_med_052',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Sri Lankan batsman played an iconic fourth-innings knock of 153 not out, forging an unbroken 78-run last-wicket partnership with Vishwa Fernando to defeat South Africa in Durban in 2019?',
            options: ['Dimuth Karunaratne', 'Kusal Perera', 'Niroshan Dickwella', 'Dhananjaya de Silva'],
            answer: 1,
            explanation: 'Kusal Perera\'s 153* is rated by Wisden as one of the greatest Test innings of all time, pulling off an improbable one-wicket chase.'
        },
        {
            id: 'cricket_med_053',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'How many total wickets did Australian left-arm fast bowler Mitchell Johnson capture in the 2013-14 Ashes series to terrorize England in a 5-0 whitewash?',
            options: ['29', '37', '42', '45'],
            answer: 1,
            explanation: 'Mitchell Johnson took 37 wickets at an average of 13.97 with searing pace and hostility to sweep England 5-0.'
        },
        {
            id: 'cricket_med_054',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which English opening batsman scored 766 runs at an average of 127.66 during the 2010-11 Ashes series in Australia, leading England to a 3-1 victory?',
            options: ['Andrew Strauss', 'Alastair Cook', 'Jonathan Trott', 'Ian Bell'],
            answer: 1,
            explanation: 'Alastair Cook batted for over 36 hours in the series, scoring 235*, 148, and 189 to guide England to their first series win in Australia in 24 years.'
        },
        {
            id: 'cricket_med_055',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which New Zealand swing bowler took 7 wickets for 33 runs in Wellington to bowl England out for 123 during the 2015 ICC Cricket World Cup?',
            options: ['Trent Boult', 'Tim Southee', 'Matt Henry', 'Adam Milne'],
            answer: 1,
            explanation: 'Tim Southee\'s late-swinging masterclass in February 2015 produced New Zealand\'s best bowling figures in World Cup history.'
        },
        {
            id: 'cricket_med_056',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian batsman scored twin centuries (144 and 142) in his comeback Test match against England at Edgbaston in the 2019 Ashes?',
            options: ['David Warner', 'Steve Smith', 'Marnus Labuschagne', 'Usman Khawaja'],
            answer: 1,
            explanation: 'Steve Smith scored 774 runs in the 2019 Ashes series, beginning with masterclass centuries in both innings at Edgbaston.'
        },
        {
            id: 'cricket_med_057',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian batsman became the first player to score centuries in his first three consecutive Test matches, scoring them against the West Indies and England in 1984-85?',
            options: ['Sunil Gavaskar', 'Mohammad Azharuddin', 'Dilip Vengsarkar', 'Gundappa Viswanath'],
            answer: 1,
            explanation: 'Mohammad Azharuddin began his Test career with centuries at Kolkata (110), Chennai (105), and Kanpur (122) in 1984-85.'
        },
        {
            id: 'cricket_med_058',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was the leading run-scorer in the inaugural 2007 ICC World Twenty20 in South Africa, scoring 265 runs at an average of 53.00?',
            options: ['Gautam Gambhir', 'Matthew Hayden', 'Misbah-ul-Haq', 'Yuvraj Singh'],
            answer: 1,
            explanation: 'Australia\'s Matthew Hayden was the tournament\'s top scorer, hitting 4 half-centuries in 6 innings.'
        },
        {
            id: 'cricket_med_059',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was the leading wicket-taker in the 2007 ICC World Twenty20, claiming 13 wickets for finalists Pakistan?',
            options: ['Shahid Afridi', 'Umar Gul', 'RP Singh', 'Stuart Clark'],
            answer: 1,
            explanation: 'Umar Gul\'s pinpoint reverse-swinging yorkers earned him 13 wickets at an average of 11.92 in the 2007 tournament.'
        },
        {
            id: 'cricket_med_060',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian left-arm pacer took 3 wickets for 26 runs in the 2007 T20 World Cup final in Johannesburg to win Player of the Match?',
            options: ['Zaheer Khan', 'Irfan Pathan', 'RP Singh', 'Joginder Sharma'],
            answer: 1,
            explanation: 'Irfan Pathan dismissed Shoaib Malik, Shahid Afridi, and Yasir Arafat in a tight spell that broke Pakistan\'s middle order in the final.'
        },
        {
            id: 'cricket_med_061',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian batsman scored 75 runs off 54 balls to top-score for India in the 2007 ICC World Twenty20 final against Pakistan?',
            options: ['Virender Sehwag', 'Gautam Gambhir', 'Yuvraj Singh', 'Rohit Sharma'],
            answer: 1,
            explanation: 'Gautam Gambhir anchored India\'s innings of 157/5, providing the crucial backbone before Rohit Sharma\'s 30* cameo.'
        },
        {
            id: 'cricket_med_062',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler conceded only 1 run and took 2 wickets in the 19th over against Bangladesh in the 2016 World T20 in Bengaluru to set up India\'s 1-run win?',
            options: ['Ravichandran Ashwin', 'Jasprit Bumrah', 'Ashish Nehra', 'Hardik Pandya'],
            answer: 1,
            explanation: 'Jasprit Bumrah\'s immaculate 19th over conceded just 6 runs, setting up Hardik Pandya to defend 2 runs off the final 3 balls.'
        },
        {
            id: 'cricket_med_063',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In the famous 1-run win against Bangladesh in Bengaluru in 2016, which Bangladeshi batsman was famously run out by MS Dhoni sprinting to the stumps on the final ball?',
            options: ['Mushfiqur Rahim', 'Mustafizur Rahman', 'Mahmudullah', 'Shuvagata Hom'],
            answer: 1,
            explanation: 'MS Dhoni removed his right glove, collected the ball from Hardik Pandya, and out-sprinted non-striker Mustafizur Rahman to effect the match-winning run out.'
        },
        {
            id: 'cricket_med_064',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian batsman scored 178 off 139 balls against South Africa in Centurion in 2016, the second-highest individual ODI score by an Australian?',
            options: ['Aaron Finch', 'David Warner', 'Steve Smith', 'Shane Watson'],
            answer: 1,
            explanation: 'David Warner\'s blistering 178 in October 2016 fell just seven runs short of Shane Watson\'s Australian record of 185*.'
        },
        {
            id: 'cricket_med_065',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Tournament in the 2014 ICC Men\'s T20 World Cup in Bangladesh, scoring 319 runs at an average of 106.33?',
            options: ['Kumar Sangakkara', 'Virat Kohli', 'Rohit Sharma', 'Mahela Jayawardene'],
            answer: 1,
            explanation: 'Virat Kohli won the Player of the Tournament award in 2014, hitting four half-centuries including 77 in the final against Sri Lanka.'
        },
        {
            id: 'cricket_med_066',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Tournament in the 2016 ICC Men\'s T20 World Cup in India, scoring 273 runs at an average of 136.50?',
            options: ['Joe Root', 'Virat Kohli', 'Chris Gayle', 'Marlon Samuels'],
            answer: 1,
            explanation: 'Virat Kohli became the first cricketer to win back-to-back Player of the Tournament awards at the Men\'s T20 World Cup (2014 and 2016).'
        },
        {
            id: 'cricket_med_067',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which team was awarded the 2019 ICC Spirit of Cricket Award after their captain and players showed immense grace in defeat in the World Cup final?',
            options: ['England', 'New Zealand', 'India', 'Afghanistan'],
            answer: 1,
            explanation: 'Kane Williamson and the New Zealand team were universally praised and awarded the Spirit of Cricket Award for their dignity following the tied final.'
        },
        {
            id: 'cricket_med_068',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian batsman scored a century in all three formats of international cricket (Test, ODI, T20I), the first Indian male to achieve this feat in 2010?',
            options: ['Rohit Sharma', 'Suresh Raina', 'Virat Kohli', 'KL Rahul'],
            answer: 1,
            explanation: 'Suresh Raina scored his maiden T20I century against South Africa in St Lucia in May 2010, completing the triple-format century set for India.'
        },
        {
            id: 'cricket_med_069',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian women\'s batsman was the first to score a century in T20 Internationals for India, hitting 103 off 51 balls against New Zealand in Guyana in 2018?',
            options: ['Smriti Mandhana', 'Harmanpreet Kaur', 'Mithali Raj', 'Jemimah Rodrigues'],
            answer: 1,
            explanation: 'Harmanpreet Kaur struck 8 sixes in her historic century at the 2018 ICC Women\'s World Twenty20 opening match.'
        },
        {
            id: 'cricket_med_070',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian women\'s cricketer holds the record for the highest individual score in Women\'s T20 Internationals (148 not out off 66 balls against Sri Lanka in 2019)?',
            options: ['Beth Mooney', 'Alyssa Healy', 'Meg Lanning', 'Ellyse Perry'],
            answer: 1,
            explanation: 'Alyssa Healy smashed 19 fours and 7 sixes at North Sydney Oval on October 2, 2019, setting the world T20I benchmark.'
        },
        {
            id: 'cricket_med_071',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler took 6 wickets for 7 runs against England in Manchester in 2021, the best bowling figures in women\'s T20I history at the time?',
            options: ['Sophie Ecclestone', 'Anjali Sarvani', 'Amy Satterthwaite', 'Ellyse Perry'],
            answer: 0,
            explanation: 'World number one spinner Sophie Ecclestone has regularly dominated women\'s T20 bowling rankings with her accurate left-arm orthodox spin.'
        },
        {
            id: 'cricket_med_072',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian bowler took 6 wickets for 25 runs on his Test debut against the West Indies at Eden Gardens in November 2013 in Sachin Tendulkar\'s farewell series?',
            options: ['Bhuvneshwar Kumar', 'Mohammed Shami', 'Ravichandran Ashwin', 'Umesh Yadav'],
            answer: 1,
            explanation: 'Mohammed Shami generated fiery reverse swing to take 9 wickets in the match (including 5/47 in the second innings) on Test debut in Kolkata.'
        },
        {
            id: 'cricket_med_073',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In which city did Sachin Tendulkar play his 200th and final Test match in November 2013 against the West Indies before retiring from international cricket?',
            options: ['Kolkata', 'Mumbai', 'Chennai', 'Delhi'],
            answer: 1,
            explanation: 'Sachin Tendulkar bid an emotional farewell to cricket at his home ground, the Wankhede Stadium in Mumbai, on November 16, 2013.'
        },
        {
            id: 'cricket_med_074',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which South African batsman scored 162 not out off 66 balls against the West Indies in Sydney during the 2015 Cricket World Cup, the fastest 150 in ODI history (64 balls)?',
            options: ['Hashim Amla', 'AB de Villiers', 'Faf du Plessis', 'David Miller'],
            answer: 1,
            explanation: 'AB de Villiers hit 17 fours and 8 sixes at the SCG in February 2015, breaking the world record for the fastest 150 in One Day Internationals.'
        },
        {
            id: 'cricket_med_075',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian batsman scored centuries in both the 2023 World Test Championship final (163) and the 2023 ODI World Cup final (137) against India?',
            options: ['Steve Smith', 'Travis Head', 'David Warner', 'Marnus Labuschagne'],
            answer: 1,
            explanation: 'Travis Head was the Player of the Match in both ICC finals in 2023, orchestrating Australia\'s dual championship triumphs over India.'
        },
        {
            id: 'cricket_med_076',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which English batsman scored 319 runs against India at Edgbaston in 2011, guiding England to the World #1 Test ranking?',
            options: ['Kevin Pietersen', 'Alastair Cook', 'Ian Bell', 'Andrew Strauss'],
            answer: 1,
            explanation: 'Alastair Cook batted for 773 minutes at Birmingham in August 2011, registering his career-best Test score of 294.'
        },
        {
            id: 'cricket_med_077',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which venue in Southampton hosted the entire six-day inaugural ICC World Test Championship final between New Zealand and India in June 2021?',
            options: ['Headingley', 'Rose Bowl (Ageas Bowl)', 'Old Trafford', 'Sophia Gardens'],
            answer: 1,
            explanation: 'The Ageas Bowl (Rose Bowl) in Southampton was selected due to its integrated on-site hotel facilities for bio-secure bubble management.'
        },
        {
            id: 'cricket_med_078',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Afghan opening batsman scored an unbeaten 130 against Pakistan in the 2023 Cricket World Cup in Chennai to guide Afghanistan to a historic 8-wicket win?',
            options: ['Rahmanullah Gurbaz', 'Ibrahim Zadran', 'Hashmatullah Shahidi', 'Rahmat Shah'],
            answer: 1,
            explanation: 'Ibrahim Zadran scored 87 and was named Player of the Match alongside Rahmanullah Gurbaz (65) as Afghanistan chased down 283.'
        },
        {
            id: 'cricket_med_079',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian off-spinner took 12 wickets for 85 runs against New Zealand in Indore in October 2016, his career-best match figures in Test cricket?',
            options: ['Harbhajan Singh', 'Ravichandran Ashwin', 'Ravindra Jadeja', 'Axar Patel'],
            answer: 1,
            explanation: 'Ravichandran Ashwin took 6/81 in the first innings and 7/59 in the second innings at the Holkar Stadium to complete a 3-0 series whitewash.'
        },
        {
            id: 'cricket_med_080',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Pakistani batsman scored 101* in Dubai and 100 in Abu Dhabi in consecutive innings against Australia in 2014, including a 56-ball hundred (equaling the then-fastest Test century record)?',
            options: ['Younis Khan', 'Misbah-ul-Haq', 'Azhar Ali', 'Asad Shafiq'],
            answer: 1,
            explanation: 'Captain Misbah-ul-Haq equaled Viv Richards\' 56-ball Test century record in Abu Dhabi on November 2, 2014, against Australia.'
        },
        {
            id: 'cricket_med_081',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which New Zealand captain scored the fastest century in Test cricket history (off only 54 deliveries) in his farewell Test match against Australia in Christchurch in 2016?',
            options: ['Kane Williamson', 'Brendon McCullum', 'Ross Taylor', 'Martin Guptill'],
            answer: 1,
            explanation: 'Brendon McCullum broke Viv Richards and Misbah-ul-Haq\'s record on February 20, 2016, racing to three figures in just 54 balls at Hagley Oval.'
        },
        {
            id: 'cricket_med_082',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian wrist-spinner took 6 wickets for 25 runs against England in a T20I in Bengaluru in February 2017, the best T20I figures by an Indian bowler at the time?',
            options: ['Kuldeep Yadav', 'Yuzvendra Chahal', 'Rahul Chahar', 'Ravi Bishnoi'],
            answer: 1,
            explanation: 'Yuzvendra Chahal triggered a dramatic England collapse (losing 8 wickets for 8 runs) at the M. Chinnaswamy Stadium.'
        },
        {
            id: 'cricket_med_083',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which South African speedster took 29 wickets in 4 Tests against Australia in the 2018 home series, including 11 wickets in Port Elizabeth?',
            options: ['Dale Steyn', 'Kagiso Rabada', 'Vernon Philander', 'Morne Morkel'],
            answer: 1,
            explanation: 'Kagiso Rabada\'s fiery bowling earned him the Player of the Series award in the intensely contested 2018 series.'
        },
        {
            id: 'cricket_med_084',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which West Indian mystery spinner took 3 wickets for 9 runs in 3.4 overs in the 2012 ICC World Twenty20 final against Sri Lanka in Colombo?',
            options: ['Samuel Badree', 'Sunil Narine', 'Devendra Bishoo', 'Suleiman Benn'],
            answer: 1,
            explanation: 'Sunil Narine bamboozled Sri Lanka\'s batsmen, taking 3/9 to defend West Indies\' modest total of 137 and win the world title.'
        },
        {
            id: 'cricket_med_085',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was the captain of the England cricket team that was defeated by Bangladesh in Adelaide in 2015, knocking them out in the group stage of the World Cup?',
            options: ['Alastair Cook', 'Eoin Morgan', 'Joe Root', 'Stuart Broad'],
            answer: 1,
            explanation: 'Eoin Morgan was captain during England\'s disappointing 2015 campaign, which sparked a total reset of England\'s white-ball cricket culture.'
        },
        {
            id: 'cricket_med_086',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who scored the fastest century in Test cricket history (54 balls) against Australia in Christchurch in 2016?',
            options: ['Brendon McCullum', 'Vivian Richards', 'Misbah-ul-Haq', 'Adam Gilchrist'],
            answer: 0,
            explanation: 'Brendon McCullum smashed the fastest Test hundred off just 54 balls in his farewell Test match against Australia at Hagley Oval, Christchurch in February 2016.'
        },
        {
            id: 'cricket_med_087',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler took the first-ever hat-trick in ICC Men\'s T20 World Cup history during the 2007 tournament?',
            options: ['Lasith Malinga', 'Brett Lee', 'Umar Gul', 'Chaminda Vaas'],
            answer: 1,
            explanation: 'Australia fast bowler Brett Lee claimed the first T20 World Cup hat-trick against Bangladesh at Cape Town in the inaugural 2007 edition.'
        },
        {
            id: 'cricket_med_088',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who won the Most Valuable Player (Player of the Tournament) award in the inaugural 2023 Women\'s Premier League (WPL)?',
            options: ['Meg Lanning', 'Harmanpreet Kaur', 'Hayley Matthews', 'Nat Sciver-Brunt'],
            answer: 2,
            explanation: 'Mumbai Indians all-rounder Hayley Matthews won the MVP award in WPL 2023 after scoring 271 runs and taking 16 wickets.'
        },
        {
            id: 'cricket_med_089',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In which year did the ICC officially introduce concussion substitutes in international cricket?',
            options: ['2017', '2018', '2019', '2021'],
            answer: 2,
            explanation: 'The ICC introduced like-for-like concussion substitutes in international cricket in August 2019, debuting during the 2019 Ashes series.'
        },
        {
            id: 'cricket_med_090',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was the first cricketer in Test history to be used as a concussion substitute?',
            options: ['Marnus Labuschagne', 'Travis Head', 'Cameron Green', 'Matthew Wade'],
            answer: 0,
            explanation: 'Marnus Labuschagne replaced Steve Smith at Lord\'s during the second Ashes Test in August 2019 after Smith suffered a concussion from a Jofra Archer bouncer.'
        },
        {
            id: 'cricket_med_091',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler holds the record for the best bowling figures in IPL history with 6 wickets for 12 runs?',
            options: ['Sohail Tanvir', 'Alzarri Joseph', 'Anil Kumble', 'Adam Zampa'],
            answer: 1,
            explanation: 'West Indian pacer Alzarri Joseph took 6 for 12 on his IPL debut for Mumbai Indians against Sunrisers Hyderabad in Hyderabad in April 2019.'
        },
        {
            id: 'cricket_med_092',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Match in the 2021 ICC Men\'s T20 World Cup final between Australia and New Zealand?',
            options: ['David Warner', 'Mitchell Marsh', 'Josh Hazlewood', 'Kane Williamson'],
            answer: 1,
            explanation: 'Mitchell Marsh was awarded Player of the Match after smashing an unbeaten 77 runs from 50 balls to power Australia to their maiden T20 World Cup title in Dubai.'
        },
        {
            id: 'cricket_med_093',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who finished as the leading run-scorer in the 2019 ICC Cricket World Cup with 648 runs?',
            options: ['David Warner', 'Rohit Sharma', 'Kane Williamson', 'Joe Root'],
            answer: 1,
            explanation: 'Rohit Sharma topped the run-scoring charts at the 2019 World Cup in England with 648 runs in 9 innings, including a record five centuries.'
        },
        {
            id: 'cricket_med_094',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Sri Lankan batter scored an iconic unbeaten 153 to secure a thrilling 1-wicket Test win against South Africa at Durban in 2019?',
            options: ['Angelo Mathews', 'Dimuth Karunaratne', 'Kusal Mendis', 'Kusal Perera'],
            answer: 3,
            explanation: 'Kusal Perera played one of Test cricket\'s greatest innings, scoring 153* and adding 78 unbroken runs with number 11 Vishwa Fernando to seal victory in Durban.'
        },
        {
            id: 'cricket_med_095',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who captained England to their first-ever ICC global limited-overs trophy at the 2010 ICC World Twenty20 in Barbados?',
            options: ['Eoin Morgan', 'Paul Collingwood', 'Andrew Strauss', 'Kevin Pietersen'],
            answer: 1,
            explanation: 'Paul Collingwood captained England to victory in the 2010 World Twenty20 final against Australia at the Kensington Oval in Bridgetown, Barbados.'
        },
        {
            id: 'cricket_med_096',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian batter scored an unbeaten 73 battling severe back spasms to guide India to a thrilling 1-wicket Test win over Australia at Mohali in 2010?',
            options: ['Sachin Tendulkar', 'VVS Laxman', 'Rahul Dravid', 'Suresh Raina'],
            answer: 1,
            explanation: 'VVS Laxman scored an iconic 73 not out, batting with runner Suresh Raina and tailenders Ishant Sharma and Pragyan Ojha, to chase down 216 at Mohali in October 2010.'
        },
        {
            id: 'cricket_med_097',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In January 2021, India breached Australia\'s fortress at the Gabba in Brisbane, ending their unbeaten streak there of how many years?',
            options: ['22 years', '28 years', '32 years', '40 years'],
            answer: 2,
            explanation: 'Australia had remained unbeaten in Tests at the Gabba since November 1988 (32 years) until India chased down 328 on Day 5 on January 19, 2021.'
        },
        {
            id: 'cricket_med_098',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who won the Orange Cap as the highest run-scorer in the 2024 Indian Premier League season with 741 runs?',
            options: ['Ruturaj Gaikwad', 'Travis Head', 'Virat Kohli', 'Riyan Parag'],
            answer: 2,
            explanation: 'Virat Kohli won the Orange Cap in IPL 2024 for Royal Challengers Bengaluru, scoring 741 runs in 15 matches at an average of 61.75.'
        },
        {
            id: 'cricket_med_099',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler took four wickets in four consecutive deliveries against New Zealand in a T20I at Pallekele in September 2019?',
            options: ['Rashid Khan', 'Lasith Malinga', 'Curtis Campher', 'Jason Holder'],
            answer: 1,
            explanation: 'Lasith Malinga removed Colin Munro, Hamish Rutherford, Colin de Grandhomme, and Ross Taylor in four consecutive balls at Pallekele in 2019.'
        },
        {
            id: 'cricket_med_100',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which batter hit six sixes in an over off Sri Lanka\'s Akila Dananjaya in a T20I match in Coolidge, Antigua in March 2021?',
            options: ['Yuvraj Singh', 'Kieron Pollard', 'Chris Gayle', 'Nicholas Pooran'],
            answer: 1,
            explanation: 'West Indies captain Kieron Pollard smashed 6 sixes in an over off Akila Dananjaya, right after Dananjaya had taken a hat-trick in the same match.'
        },
        {
            id: 'cricket_med_101',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which franchise won the 2024 Women\'s Premier League (WPL) championship, defeating Delhi Capitals in the final?',
            options: ['Mumbai Indians', 'Royal Challengers Bangalore', 'UP Warriorz', 'Gujarat Giants'],
            answer: 1,
            explanation: 'Royal Challengers Bangalore (RCB) won their maiden WPL title in March 2024 by defeating Delhi Capitals by 8 wickets at the Arun Jaitley Stadium in Delhi.'
        },
        {
            id: 'cricket_med_102',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who captained Royal Challengers Bangalore to their historic WPL title victory in 2024?',
            options: ['Ellyse Perry', 'Smriti Mandhana', 'Sophie Devine', 'Richa Ghosh'],
            answer: 1,
            explanation: 'Smriti Mandhana captained Royal Challengers Bangalore Women to the WPL 2024 title, ending RCB\'s long wait for a franchise trophy.'
        },
        {
            id: 'cricket_med_103',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler won the Purple Cap for taking the most wickets (24 wickets) in IPL 2024 playing for Punjab Kings?',
            options: ['Jasprit Bumrah', 'Harshal Patel', 'Varun Chakaravarthy', 'Arshdeep Singh'],
            answer: 1,
            explanation: 'Harshal Patel won his second IPL Purple Cap in 2024 representing Punjab Kings, claiming 24 wickets in 14 matches.'
        },
        {
            id: 'cricket_med_104',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which nation hosted the 2013 ICC Champions Trophy, won by India under MS Dhoni\'s captaincy?',
            options: ['South Africa', 'England and Wales', 'Australia', 'Sri Lanka'],
            answer: 1,
            explanation: 'England and Wales hosted the 2013 ICC Champions Trophy. India defeated England by 5 runs in a rain-reduced 20-over final at Edgbaston, Birmingham.'
        },
        {
            id: 'cricket_med_105',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who won the Golden Bat for most runs (363 runs) in India\'s title-winning 2013 ICC Champions Trophy campaign?',
            options: ['Virat Kohli', 'Rohit Sharma', 'Shikhar Dhawan', 'Suresh Raina'],
            answer: 2,
            explanation: 'Shikhar Dhawan won the Golden Bat and Player of the Tournament in the 2013 Champions Trophy, scoring 363 runs at an average of 90.75 with two centuries.'
        },
        {
            id: 'cricket_med_106',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who scored 149 runs off 44 balls against the West Indies in Johannesburg in January 2015, setting the world record for the fastest ODI hundred?',
            options: ['Corey Anderson', 'Shahid Afridi', 'AB de Villiers', 'Glenn Maxwell'],
            answer: 2,
            explanation: 'South Africa\'s AB de Villiers reached his century off just 31 deliveries at the Wanderers in Johannesburg, breaking Corey Anderson\'s 36-ball record.'
        },
        {
            id: 'cricket_med_107',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian bowler took a match-winning hat-trick in the final over against Afghanistan in the 2019 ICC Cricket World Cup?',
            options: ['Jasprit Bumrah', 'Bhuvneshwar Kumar', 'Mohammed Shami', 'Kuldeep Yadav'],
            answer: 2,
            explanation: 'Mohammed Shami dismissed Mohammad Nabi, Aftab Alam, and Mujeeb Ur Rahman in consecutive balls in the 50th over to seal an 11-run victory in Southampton.'
        },
        {
            id: 'cricket_med_108',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who captained Australia to victory over India in the 2023 ICC World Test Championship final at The Oval?',
            options: ['Steve Smith', 'Pat Cummins', 'David Warner', 'Tim Paine'],
            answer: 1,
            explanation: 'Pat Cummins captained Australia to a 209-run victory over India in the second ICC World Test Championship final at The Oval in London in June 2023.'
        },
        {
            id: 'cricket_med_109',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian batter marked his Test return by scoring twin centuries (144 and 142) in the 2019 Ashes Test at Edgbaston?',
            options: ['David Warner', 'Marnus Labuschagne', 'Steve Smith', 'Usman Khawaja'],
            answer: 2,
            explanation: 'Steve Smith scored 144 in the first innings and 142 in the second innings at Edgbaston in August 2019, leading Australia to a 251-run victory.'
        },
        {
            id: 'cricket_med_110',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In which bilateral Test series was player-requested DRS (Decision Review System) first officially trialed in international cricket?',
            options: ['2007 England vs India', '2008 India vs Sri Lanka', '2009 South Africa vs Australia', '2010 England vs Pakistan'],
            answer: 1,
            explanation: 'The player-referral DRS concept was first trialed during India\'s three-Test tour of Sri Lanka in July-August 2008.'
        },
        {
            id: 'cricket_med_111',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which spinner became only the third bowler in Test history to take all 10 wickets in an innings, doing so against India in Mumbai in 2021?',
            options: ['Nathan Lyon', 'Keshav Maharaj', 'Ajaz Patel', 'Prabath Jayasuriya'],
            answer: 2,
            explanation: 'New Zealand left-arm spinner Ajaz Patel took 10 for 119 in the first innings at the Wankhede Stadium, Mumbai in December 2021, joining Jim Laker and Anil Kumble.'
        },
        {
            id: 'cricket_med_112',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Tournament and Player of the Final in the 2022 ICC Men\'s T20 World Cup in Australia?',
            options: ['Ben Stokes', 'Sam Curran', 'Jos Buttler', 'Alex Hales'],
            answer: 1,
            explanation: 'England left-arm pacer Sam Curran claimed 13 wickets at an economy of 6.40, including 3/12 in the final against Pakistan, winning both individual awards.'
        },
        {
            id: 'cricket_med_113',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Chris Gayle scored the highest individual score in T20 history (175* off 66 balls) in IPL 2013 against which franchise?',
            options: ['Pune Warriors India', 'Kochi Tuskers Kerala', 'Delhi Daredevils', 'Kings XI Punjab'],
            answer: 0,
            explanation: 'Gayle hammered 175 not out with 17 sixes and 13 fours for RCB against Pune Warriors India at the M. Chinnaswamy Stadium in Bengaluru on April 23, 2013.'
        },
        {
            id: 'cricket_med_114',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who played an unforgettable match-winning knock of 82 not out off 53 balls against Pakistan at Melbourne in the 2022 T20 World Cup?',
            options: ['Hardik Pandya', 'Rohit Sharma', 'Suryakumar Yadav', 'Virat Kohli'],
            answer: 3,
            explanation: 'Virat Kohli produced a masterpiece chase at the MCG on October 23, 2022, reviving India from 31/4 to chase down 160 on the final ball.'
        },
        {
            id: 'cricket_med_115',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian bowler recorded figures of 6 wickets for 7 runs, including a hat-trick, against Bangladesh in a T20I at Nagpur in November 2019?',
            options: ['Yuzvendra Chahal', 'Deepak Chahar', 'Bhuvneshwar Kumar', 'Shardul Thakur'],
            answer: 1,
            explanation: 'Deepak Chahar claimed 6/7 in 3.2 overs with a hat-trick across two overs to seal a 30-run victory and a series win for India in Nagpur.'
        },
        {
            id: 'cricket_med_116',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which team defeated Sri Lanka in Colombo to win their maiden ICC World Twenty20 championship in October 2012?',
            options: ['Australia', 'England', 'West Indies', 'Pakistan'],
            answer: 2,
            explanation: 'West Indies defended 137 by bowling out hosts Sri Lanka for 101 at the R. Premadasa Stadium in Colombo, winning by 36 runs under Daren Sammy.'
        },
        {
            id: 'cricket_med_117',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who captained the West Indies men\'s team to both their 2012 and 2016 ICC T20 World Cup titles?',
            options: ['Chris Gayle', 'Daren Sammy', 'Dwayne Bravo', 'Kieron Pollard'],
            answer: 1,
            explanation: 'Daren Sammy holds the distinction of being the first captain to lead his country to two ICC Men\'s T20 World Cup titles (2012 in Sri Lanka and 2016 in India).'
        },
        {
            id: 'cricket_med_118',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which batter scored an astonishing 201 not out off 128 balls while battling severe physical cramps against Afghanistan in the 2023 World Cup?',
            options: ['Travis Head', 'David Warner', 'Mitchell Marsh', 'Glenn Maxwell'],
            answer: 3,
            explanation: 'Glenn Maxwell rescued Australia from 91/7 to chase down 292 at Wankhede Stadium, Mumbai in November 2023, scoring Australia\'s first-ever Men\'s ODI double century.'
        },
        {
            id: 'cricket_med_119',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which cricketer was awarded the Sir Garfield Sobers Trophy as ICC Men\'s Cricketer of the Year for 2023?',
            options: ['Virat Kohli', 'Pat Cummins', 'Travis Head', 'Ravindra Jadeja'],
            answer: 1,
            explanation: 'Pat Cummins won the Sir Garfield Sobers Trophy for 2023 after captaining Australia to the World Test Championship title and the ODI World Cup title.'
        },
        {
            id: 'cricket_med_120',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler took hat-tricks in back-to-back matches (against Bangladesh and Afghanistan) during the 2024 ICC Men\'s T20 World Cup?',
            options: ['Mitchell Starc', 'Pat Cummins', 'Adam Zampa', 'Trent Boult'],
            answer: 1,
            explanation: 'Pat Cummins achieved the historic feat of taking hat-tricks in consecutive Super 8 games against Bangladesh and Afghanistan in the Caribbean in June 2024.'
        },
        {
            id: 'cricket_med_121',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which franchise won the inaugural Indian Premier League title in 2008 under the inspirational captaincy of Shane Warne?',
            options: ['Chennai Super Kings', 'Rajasthan Royals', 'Kolkata Knight Riders', 'Delhi Daredevils'],
            answer: 1,
            explanation: 'Rajasthan Royals defeated Chennai Super Kings by 3 wickets on the last ball of the final at DY Patil Stadium in Navi Mumbai to win IPL 2008.'
        },
        {
            id: 'cricket_med_122',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was the leading run-scorer in the 2011 ICC Cricket World Cup with 500 runs across 9 matches?',
            options: ['Sachin Tendulkar', 'Kumar Sangakkara', 'Tillakaratne Dilshan', 'Yuvraj Singh'],
            answer: 2,
            explanation: 'Sri Lankan opener Tillakaratne Dilshan topped the run-scoring leaderboard in the 2011 World Cup with 500 runs, just ahead of Sachin Tendulkar (482).'
        },
        {
            id: 'cricket_med_123',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which wicketkeeper sprinted without his right glove to run out Mustafizur Rahman on the final ball in the 2016 World T20 in Bengaluru?',
            options: ['Dinesh Karthik', 'MS Dhoni', 'Wriddhiman Saha', 'Rishabh Pant'],
            answer: 1,
            explanation: 'MS Dhoni ran out Mustafizur Rahman on the final ball bowled by Hardik Pandya, sealing an improbable 1-run win for India over Bangladesh at the Chinnaswamy.'
        },
        {
            id: 'cricket_med_124',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which team did Gujarat Titans defeat in the final to lift the IPL trophy in their debut season in 2022?',
            options: ['Lucknow Super Giants', 'Rajasthan Royals', 'Royal Challengers Bangalore', 'Chennai Super Kings'],
            answer: 1,
            explanation: 'Gujarat Titans defeated Rajasthan Royals by 7 wickets in front of over 100,000 fans at the Narendra Modi Stadium in Ahmedabad to win IPL 2022.'
        },
        {
            id: 'cricket_med_125',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who captained Gujarat Titans to their maiden IPL championship title in 2022?',
            options: ['Rashid Khan', 'Hardik Pandya', 'Shubman Gill', 'David Miller'],
            answer: 1,
            explanation: 'Hardik Pandya led Gujarat Titans in their inaugural season, also winning Player of the Match in the 2022 final with figures of 3/17 and 34 runs.'
        },
        {
            id: 'cricket_med_126',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'At which iconic venue did Rohit Sharma smash 264 against Sri Lanka in November 2014, the highest individual score in ODI history?',
            options: ['Wankhede Stadium, Mumbai', 'Eden Gardens, Kolkata', 'M. Chinnaswamy Stadium, Bengaluru', 'Feroz Shah Kotla, Delhi'],
            answer: 1,
            explanation: 'Rohit Sharma scored 264 off 173 balls with 33 fours and 9 sixes at Eden Gardens, Kolkata on November 13, 2014.'
        },
        {
            id: 'cricket_med_127',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Match in the dramatic 2019 ICC Cricket World Cup final at Lord\'s between England and New Zealand?',
            options: ['Kane Williamson', 'Jofra Archer', 'Ben Stokes', 'Jos Buttler'],
            answer: 2,
            explanation: 'Ben Stokes scored an unbeaten 84 in the main chase and added 8 runs in the Super Over to earn the Player of the Match award in the 2019 World Cup final.'
        },
        {
            id: 'cricket_med_128',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which team won the 2023 Men\'s Asia Cup after dismissing Sri Lanka for just 50 runs in the final in Colombo?',
            options: ['Pakistan', 'India', 'Bangladesh', 'Afghanistan'],
            answer: 1,
            explanation: 'India routed Sri Lanka for 50 in 15.2 overs and chased the target in 6.1 overs without losing a wicket to win their 8th Asia Cup title in September 2023.'
        },
        {
            id: 'cricket_med_129',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian pacer took 6 for 21, including 4 wickets in a single over, in the 2023 Asia Cup final against Sri Lanka?',
            options: ['Jasprit Bumrah', 'Mohammed Shami', 'Mohammed Siraj', 'Shardul Thakur'],
            answer: 2,
            explanation: 'Mohammed Siraj produced a fiery opening spell at the R. Premadasa Stadium in Colombo, taking four wickets in the fourth over of the innings.'
        },
        {
            id: 'cricket_med_130',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which batter scored the fastest half-century in IPL history (off 13 balls) playing for Rajasthan Royals against KKR in 2023?',
            options: ['KL Rahul', 'Pat Cummins', 'Yashasvi Jaiswal', 'Nicholas Pooran'],
            answer: 2,
            explanation: 'Yashasvi Jaiswal smashed a 13-ball fifty at Eden Gardens on May 11, 2023, breaking the previous record of 14 balls held by KL Rahul and Pat Cummins.'
        },
        {
            id: 'cricket_med_131',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Tournament in the 2024 ICC Women\'s T20 World Cup held in the UAE?',
            options: ['Laura Wolvaardt', 'Amelia Kerr', 'Sophie Devine', 'Beth Mooney'],
            answer: 1,
            explanation: 'New Zealand all-rounder Amelia Kerr won Player of the Tournament and Player of the Final after taking 15 wickets (tournament record) and scoring 135 runs.'
        },
        {
            id: 'cricket_med_132',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which nation won their first-ever ICC Women\'s T20 World Cup title in Dubai in October 2024 by defeating South Africa in the final?',
            options: ['England', 'India', 'New Zealand', 'West Indies'],
            answer: 2,
            explanation: 'New Zealand Women, captained by Sophie Devine, defeated South Africa by 32 runs at the Dubai International Stadium to lift their first T20 World Cup.'
        },
        {
            id: 'cricket_med_133',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which West Indian batter struck four consecutive sixes off Ben Stokes in the final over to win the 2016 ICC World Twenty20 in Kolkata?',
            options: ['Marlon Samuels', 'Carlos Brathwaite', 'Andre Russell', 'Darren Sammy'],
            answer: 1,
            explanation: 'Carlos Brathwaite hit four sixes off the first four deliveries of the 20th over bowled by Ben Stokes at Eden Gardens, prompting Ian Bishop\'s famous commentary line.'
        },
        {
            id: 'cricket_med_134',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which bowler took 5 wickets for just 5 runs in a lethal spell against Sri Lanka at the Wankhede Stadium in the 2023 World Cup?',
            options: ['Jasprit Bumrah', 'Mohammed Siraj', 'Mohammed Shami', 'Kuldeep Yadav'],
            answer: 2,
            explanation: 'Mohammed Shami dismantled Sri Lanka\'s batting line-up, taking 5/5 in 5 overs as Sri Lanka were bowled out for 55 chasing 358.'
        },
        {
            id: 'cricket_med_135',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who served as the head coach of the Indian Men\'s cricket team when they won the 2024 ICC Men\'s T20 World Cup in Barbados?',
            options: ['Ravi Shastri', 'Rahul Dravid', 'Gautam Gambhir', 'VVS Laxman'],
            answer: 1,
            explanation: 'Rahul Dravid concluded his successful tenure as India head coach with the 2024 Men\'s T20 World Cup triumph in Bridgetown, Barbados in June 2024.'
        },
        {
            id: 'cricket_med_136',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian wicketkeeper-batter holds the record for the highest individual score in Women\'s T20I cricket among full members with 148*?',
            options: ['Meg Lanning', 'Beth Mooney', 'Alyssa Healy', 'Ellyse Perry'],
            answer: 2,
            explanation: 'Alyssa Healy blasted 148 not out off 61 balls against Sri Lanka at the North Sydney Oval in October 2019.'
        },
        {
            id: 'cricket_med_137',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who won the Purple Cap for taking the most wickets (28 wickets) in the 2023 Indian Premier League?',
            options: ['Rashid Khan', 'Mohit Sharma', 'Mohammed Shami', 'Piyush Chawla'],
            answer: 2,
            explanation: 'Mohammed Shami led the IPL 2023 wickets tally with 28 wickets in 17 matches for Gujarat Titans, narrowly ahead of teammates Mohit Sharma and Rashid Khan (27 each).'
        },
        {
            id: 'cricket_med_138',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which English all-rounder scored an unbeaten 135 to win the third Ashes Test at Headingley in 2019 with number 11 Jack Leach?',
            options: ['Joe Root', 'Ben Stokes', 'Jos Buttler', 'Jonny Bairstow'],
            answer: 1,
            explanation: 'Ben Stokes carried England across the finish line with a memorable 135 not out, sharing a legendary 76-run tenth-wicket stand with Jack Leach (1*).'
        },
        {
            id: 'cricket_med_139',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who finished as the tournament\'s leading wicket-taker with 24 wickets in the 2023 ICC Men\'s Cricket World Cup?',
            options: ['Adam Zampa', 'Dilshan Madushanka', 'Jasprit Bumrah', 'Mohammed Shami'],
            answer: 3,
            explanation: 'Mohammed Shami bagged 24 wickets in just 7 games at an incredible average of 10.70 and strike rate of 12.20 in the 2023 World Cup.'
        },
        {
            id: 'cricket_med_140',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which country won the 2021 ICC Men\'s T20 World Cup hosted in the UAE and Oman?',
            options: ['New Zealand', 'Pakistan', 'England', 'Australia'],
            answer: 3,
            explanation: 'Australia captured their first ICC Men\'s T20 World Cup title in November 2021 by defeating trans-Tasman rivals New Zealand by 8 wickets in the final in Dubai.'
        },
        {
            id: 'cricket_med_141',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who captained Australia to their maiden ICC Men\'s T20 World Cup title in 2021?',
            options: ['Steve Smith', 'Pat Cummins', 'Aaron Finch', 'David Warner'],
            answer: 2,
            explanation: 'Aaron Finch led Australia through the tournament and lifted the trophy after the final victory over New Zealand in Dubai.'
        },
        {
            id: 'cricket_med_142',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'At which stadium was the final of the 2023 ICC Men\'s Cricket World Cup played between India and Australia?',
            options: ['Wankhede Stadium, Mumbai', 'Eden Gardens, Kolkata', 'Narendra Modi Stadium, Ahmedabad', 'M. A. Chidambaram Stadium, Chennai'],
            answer: 2,
            explanation: 'The 2023 World Cup final took place on November 19, 2023, at the Narendra Modi Stadium in Ahmedabad, where Australia defeated India by 6 wickets.'
        },
        {
            id: 'cricket_med_143',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who took the sensational boundary catch to dismiss David Miller in the 20th over of the 2024 ICC Men\'s T20 World Cup final?',
            options: ['Axar Patel', 'Hardik Pandya', 'Suryakumar Yadav', 'Ravindra Jadeja'],
            answer: 2,
            explanation: 'Suryakumar Yadav took a breathtaking catch inches inside the long-off boundary cushion off Hardik Pandya to seal India\'s win over South Africa in Barbados.'
        },
        {
            id: 'cricket_med_144',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which franchise posted the highest total in IPL history (287 for 3 against RCB) in Bengaluru in April 2024?',
            options: ['Kolkata Knight Riders', 'Sunrisers Hyderabad', 'Mumbai Indians', 'Chennai Super Kings'],
            answer: 1,
            explanation: 'Sunrisers Hyderabad posted 287/3 against Royal Challengers Bengaluru at the Chinnaswamy Stadium on April 15, 2024, breaking their own previous record of 277/3.'
        },
        {
            id: 'cricket_med_145',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Australian batter scored a blistering 102 off 41 balls, including a 39-ball hundred, for Sunrisers Hyderabad against RCB in IPL 2024?',
            options: ['David Warner', 'Travis Head', 'Glenn Maxwell', 'Mitchell Marsh'],
            answer: 1,
            explanation: 'Travis Head smashed 102 off 39 balls to record the fourth-fastest century in IPL history and launch SRH to their record 287/3.'
        },
        {
            id: 'cricket_med_146',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who became the first player in history to score five centuries in a single edition of an ICC Men\'s Cricket World Cup?',
            options: ['Kumar Sangakkara', 'Sachin Tendulkar', 'Rohit Sharma', 'Quinton de Kock'],
            answer: 2,
            explanation: 'Rohit Sharma scored five hundreds in the 2019 World Cup in England (vs South Africa, Pakistan, England, Bangladesh, and Sri Lanka).'
        },
        {
            id: 'cricket_med_147',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which team won the 2023 ICC Women\'s T20 World Cup, defeating hosts South Africa in the final in Cape Town?',
            options: ['Australia', 'England', 'India', 'New Zealand'],
            answer: 0,
            explanation: 'Australia Women won their sixth T20 World Cup title by defeating South Africa by 19 runs at Newlands in Cape Town in February 2023.'
        },
        {
            id: 'cricket_med_148',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who captained Australia to five ICC Women\'s T20 World Cup titles between 2014 and 2023 before retiring from international cricket?',
            options: ['Alyssa Healy', 'Meg Lanning', 'Ellyse Perry', 'Alex Blackwell'],
            answer: 1,
            explanation: 'Meg Lanning captained Australia to victories in 2014, 2018, 2020, and 2023 (as well as the 2022 ODI World Cup and 2022 Commonwealth Games gold) during an unmatched reign.'
        },
        {
            id: 'cricket_med_149',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian fast bowler took a Test hat-trick against the West Indies at Sabina Park, Jamaica in August 2019?',
            options: ['Ishant Sharma', 'Mohammed Shami', 'Jasprit Bumrah', 'Umesh Yadav'],
            answer: 2,
            explanation: 'Jasprit Bumrah became the third Indian bowler after Harbhajan Singh and Irfan Pathan to take a Test hat-trick, removing Bravo, Brooks, and Chase.'
        },
        {
            id: 'cricket_med_150',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which franchise finished runners-up in IPL 2022 under the captaincy of Sanju Samson?',
            options: ['Royal Challengers Bangalore', 'Lucknow Super Giants', 'Rajasthan Royals', 'Delhi Capitals'],
            answer: 2,
            explanation: 'Rajasthan Royals reached their first IPL final since 2008 in the 2022 season, finishing runners-up to champions Gujarat Titans.'
        },
        {
            id: 'cricket_med_151',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who was named Player of the Match in the 2015 ICC Cricket World Cup final at the Melbourne Cricket Ground?',
            options: ['Mitchell Starc', 'Michael Clarke', 'James Faulkner', 'Steve Smith'],
            answer: 2,
            explanation: 'James Faulkner was named Player of the Final after taking 3 wickets for 36 runs, including key wickets of Ross Taylor and Corey Anderson.'
        },
        {
            id: 'cricket_med_152',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which South African batter scored 100 off 43 balls against the West Indies at Centurion in March 2023 as South Africa chased down a record 259 in a T20I?',
            options: ['Aiden Markram', 'Heinrich Klaasen', 'Quinton de Kock', 'David Miller'],
            answer: 2,
            explanation: 'Quinton de Kock struck a blistering 100 off 44 balls to help South Africa complete the highest successful run chase in T20I history (259/4).'
        },
        {
            id: 'cricket_med_153',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who captained New Zealand to victory in the inaugural ICC World Test Championship final against India in Southampton in June 2021?',
            options: ['Brendon McCullum', 'Kane Williamson', 'Tim Southee', 'Tom Latham'],
            answer: 1,
            explanation: 'Kane Williamson led New Zealand to an 8-wicket win over India at the Rose Bowl in Southampton, lifting the maiden World Test Championship mace.'
        },
        {
            id: 'cricket_med_154',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian batter struck the winning boundary off Josh Hazlewood to seal the historic Gabba Test win in January 2021?',
            options: ['Cheteshwar Pujara', 'Rishabh Pant', 'Washington Sundar', 'Ajinkya Rahane'],
            answer: 1,
            explanation: 'Rishabh Pant scored an unbeaten 89 off 138 deliveries and drove Hazlewood through mid-off to seal the 3-wicket victory and a 2-1 series triumph.'
        },
        {
            id: 'cricket_med_155',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which West Indies all-rounder took four wickets in four balls against England in a T20I at Kensington Oval in January 2022?',
            options: ['Jason Holder', 'Andre Russell', 'Romario Shepherd', 'Odean Smith'],
            answer: 0,
            explanation: 'Jason Holder dismissed Chris Jordan, Sam Billings, Adil Rashid, and Saqib Mahmood in consecutive deliveries in the final over to win the match.'
        },
        {
            id: 'cricket_med_156',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who led India as stand-in captain to a famous Boxing Day Test victory in Melbourne in December 2020 after scoring 112?',
            options: ['Rohit Sharma', 'Ajinkya Rahane', 'Cheteshwar Pujara', 'KL Rahul'],
            answer: 1,
            explanation: 'Ajinkya Rahane scored a commanding century (112) at the MCG to lead India\'s rebound after the Adelaide defeat, earning Player of the Match.'
        },
        {
            id: 'cricket_med_157',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian batter won back-to-back ICC Men\'s T20I Cricketer of the Year awards for 2022 and 2023?',
            options: ['Virat Kohli', 'Rohit Sharma', 'Suryakumar Yadav', 'Hardik Pandya'],
            answer: 2,
            explanation: 'Suryakumar Yadav became the first player to win the ICC Men\'s T20I Cricketer of the Year award in two consecutive years (2022 and 2023).'
        },
        {
            id: 'cricket_med_158',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Ahead of the 2025 IPL mega auction, which franchise retained MS Dhoni using the reinstated uncapped player rule?',
            options: ['Rising Pune Supergiant', 'Chennai Super Kings', 'Gujarat Titans', 'Lucknow Super Giants'],
            answer: 1,
            explanation: 'Chennai Super Kings retained MS Dhoni for â‚¹4 crore under the IPL rule that classifies Indian players retired from internationals for over five years as uncapped.'
        },
        {
            id: 'cricket_med_159',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who became the most expensive player in IPL auction history when Kolkata Knight Riders bought him for â‚¹24.75 crore ahead of IPL 2024?',
            options: ['Pat Cummins', 'Mitchell Starc', 'Sam Curran', 'Cameron Green'],
            answer: 1,
            explanation: 'Australian left-arm pacer Mitchell Starc was bought by KKR for a record â‚¹24.75 crore at the Dubai auction in December 2023.'
        },
        {
            id: 'cricket_med_160',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which young Indian opening batter scored two double centuries (209 in Visakhapatnam and 214* in Rajkot) against England in early 2024?',
            options: ['Shubman Gill', 'Yashasvi Jaiswal', 'Prithvi Shaw', 'Ruturaj Gaikwad'],
            answer: 1,
            explanation: 'Yashasvi Jaiswal scored 712 runs in the five-match Test series against England in 2024, becoming only the third Indian after Vinod Kambli and Virat Kohli to hit back-to-back Test double hundreds.'
        },
        {
            id: 'cricket_med_161',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Under whose captaincy did the West Indies end a 27-year drought to beat Australia in a Test in Australia at the Gabba in January 2024?',
            options: ['Jason Holder', 'Kraigg Brathwaite', 'Rovman Powell', 'Nicholas Pooran'],
            answer: 1,
            explanation: 'Kraigg Brathwaite captained the West Indies to an emotional 8-run win at the Gabba in January 2024, their first Test victory in Australia since 1997.'
        },
        {
            id: 'cricket_med_162',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which young Guyanese fast bowler bowled through an injured toe to take 7 for 68 at the Gabba in January 2024?',
            options: ['Alzarri Joseph', 'Jayden Seales', 'Shamar Joseph', 'Kemar Roach'],
            answer: 2,
            explanation: 'Shamar Joseph bowled an unforgettable spell of fast bowling on Day 4 to dismiss Australia for 207 and earn the Player of the Series award in his debut series.'
        },
        {
            id: 'cricket_med_163',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who scored the first-ever double century in ICC Men\'s Cricket World Cup history (215 against Zimbabwe in Canberra in 2015)?',
            options: ['Martin Guptill', 'Chris Gayle', 'Rohit Sharma', 'Glenn Maxwell'],
            answer: 1,
            explanation: 'Chris Gayle smashed 215 off 147 balls with 16 sixes against Zimbabwe on February 24, 2015, becoming the first player to hit a double century at a World Cup.'
        },
        {
            id: 'cricket_med_164',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which Indian off-spinner became the second Indian bowler to reach 500 Test wickets during the Rajkot Test against England in February 2024?',
            options: ['Harbhajan Singh', 'Ravichandran Ashwin', 'Ravindra Jadeja', 'Axar Patel'],
            answer: 1,
            explanation: 'Ravichandran Ashwin reached the 500-wicket milestone in his 98th Test match when he dismissed Zak Crawley on Day 2 in Rajkot.'
        },
        {
            id: 'cricket_med_165',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Which fast bowler bowled the tense Super Over for England in the 2019 ICC Men\'s Cricket World Cup final against New Zealand?',
            options: ['Chris Woakes', 'Liam Plunkett', 'Jofra Archer', 'Mark Wood'],
            answer: 2,
            explanation: 'Jofra Archer was entrusted with England\'s Super Over, defending 15 runs to tie the Super Over and win the World Cup on boundary countback.'
        },
        {
            id: 'cricket_med_166',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'In the 2024 ICC Men\'s T20 World Cup, which team recorded a historic Super Over upset victory over Pakistan in Dallas, Texas?',
            options: ['Canada', 'United States', 'Netherlands', 'Ireland'],
            answer: 1,
            explanation: 'The United States tied Pakistan on 159 at Grand Prairie Stadium and scored 18 in the Super Over, which Saurabh Netravalkar defended to seal an iconic win.'
        },
        {
            id: 'cricket_med_167',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'medium',
            question: 'Who scored the winning boundary for Kolkata Knight Riders in the 2012 IPL final against Chennai Super Kings at Chepauk?',
            options: ['Manvinder Bisla', 'Jacques Kallis', 'Manoj Tiwary', 'Shakib Al Hasan'],
            answer: 2,
            explanation: 'Manoj Tiwary struck two boundaries off Dwayne Bravo in the final over at Chepauk to secure KKR\'s first IPL championship title in May 2012.'
        },
        // ====================================================================
        // EXPANDED CRICKET QUESTIONS - HARD (166 questions: cricket_hard_001 - cricket_hard_166)
        // ====================================================================
        {
            id: 'cricket_hard_001',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first batter in international cricket history to be dismissed \'Timed Out\' during a match at the Arun Jaitley Stadium in Delhi in 2023?',
            options: ['Kusal Mendis', 'Angelo Mathews', 'Charith Asalanka', 'Sadeera Samarawickrama'],
            answer: 1,
            explanation: 'Angelo Mathews was ruled Timed Out against Bangladesh on November 6, 2023, after arriving at the crease with a faulty helmet strap and failing to be ready to face within two minutes.'
        },
        {
            id: 'cricket_hard_002',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which opposition captain appealed for the historic \'Timed Out\' dismissal against Angelo Mathews in the 2023 ICC Cricket World Cup?',
            options: ['Tamim Iqbal', 'Shakib Al Hasan', 'Najmul Hossain Shanto', 'Litton Das'],
            answer: 1,
            explanation: 'Bangladesh captain Shakib Al Hasan appealed to the umpires for the dismissal under MCC Law 40.1, and on-field umpires Marais Erasmus and Richard Illingworth upheld it.'
        },
        {
            id: 'cricket_hard_003',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler took a historic hat-trick in the very first over of a Ranji Trophy match against Delhi in Rajkot in January 2023?',
            options: ['Jaydev Unadkat', 'Chetan Sakariya', 'Dharmendrasinh Jadeja', 'Prerak Mankad'],
            answer: 0,
            explanation: 'Saurashtra captain Jaydev Unadkat became the first bowler in the 88-year history of the Ranji Trophy to take a hat-trick in the opening over of a match, dismissing Dhruv Shorey, Vaibhav Rawal, and Yash Dhull.'
        },
        {
            id: 'cricket_hard_004',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In October 2022, the MCC officially relocated running out the non-striker while backing up from Law 41 (Unfair Play) to which Law?',
            options: ['Law 36 (Leg Before Wicket)', 'Law 38 (Run Out)', 'Law 39 (Stumped)', 'Law 42 (Players\' Conduct)'],
            answer: 1,
            explanation: 'The MCC moved the mode of dismissal to Law 38 (Run Out) to clarify that running out a non-striker backing up too far is a standard and legitimate run out.'
        },
        {
            id: 'cricket_hard_005',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first batter to be tactically \'Retired Out\' in Indian Premier League history (playing for Rajasthan Royals against LSG in 2022)?',
            options: ['Shimron Hetmyer', 'Ravichandran Ashwin', 'Riyan Parag', 'Sanju Samson'],
            answer: 1,
            explanation: 'Ravichandran Ashwin walked off the field tactically retired out after scoring 28 off 23 balls to allow Riyan Parag to bat the death overs at the Wankhede Stadium on April 10, 2022.'
        },
        {
            id: 'cricket_hard_006',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which New Zealand fast bowler bowled four consecutive maiden overs (4-4-0-3) in a Men\'s T20 World Cup match against Papua New Guinea in June 2024?',
            options: ['Trent Boult', 'Tim Southee', 'Lockie Ferguson', 'Matt Henry'],
            answer: 2,
            explanation: 'Lockie Ferguson bowled 4 maiden overs without conceding a single run, taking 3 wickets for 0 runs at Brian Lara Stadium, Tarouba in Trinidad.'
        },
        {
            id: 'cricket_hard_007',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which state team won their maiden Ranji Trophy title in June 2022 under head coach Chandrakant Pandit by defeating 41-time champions Mumbai?',
            options: ['Saurashtra', 'Madhya Pradesh', 'Vidarbha', 'Gujarat'],
            answer: 1,
            explanation: 'Madhya Pradesh, captained by Aditya Shrivastava, defeated Mumbai by 6 wickets at the M. Chinnaswamy Stadium in Bengaluru to win their first-ever Ranji Trophy title.'
        },
        {
            id: 'cricket_hard_008',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which batter smashed an unbeaten 94 off 40 balls with 10 sixes for the United States against Canada in the opening match of the 2024 T20 World Cup?',
            options: ['Steven Taylor', 'Monank Patel', 'Aaron Jones', 'Andries Gous'],
            answer: 2,
            explanation: 'Aaron Jones launched USA to a record chase of 195 against Canada in Dallas, striking the second-fastest fifty (22 balls) for an Associate player in Men\'s T20 World Cups.'
        },
        {
            id: 'cricket_hard_009',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which all-rounder registered record bowling figures of 6 for 15 in Women\'s Premier League (WPL) history playing for RCB against Mumbai Indians in 2024?',
            options: ['Sophie Molineux', 'Ellyse Perry', 'Marizanne Kapp', 'Sophie Ecclestone'],
            answer: 1,
            explanation: 'Ellyse Perry tore through Mumbai Indians\' batting line-up in Delhi on March 12, 2024, taking 6 for 15 in 4 overs to register the best figures in WPL history.'
        },
        {
            id: 'cricket_hard_010',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who became the first Indian bowler to claim a hat-trick in Women\'s Premier League (WPL) history (for UP Warriorz against Delhi Capitals in March 2024)?',
            options: ['Pooja Vastrakar', 'Deepti Sharma', 'Renuka Singh Thakur', 'Shreyanka Patil'],
            answer: 1,
            explanation: 'Deepti Sharma dismissed Meg Lanning, Annabel Sutherland, and Arundhati Reddy across two overs to secure the first WPL hat-trick by an Indian player.'
        },
        {
            id: 'cricket_hard_011',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who scored the fastest century in ICC Men\'s Cricket World Cup history (off 40 deliveries) against the Netherlands in Delhi in October 2023?',
            options: ['Aiden Markram', 'Glenn Maxwell', 'Heinrich Klaasen', 'Travis Head'],
            answer: 1,
            explanation: 'Glenn Maxwell reached his century in just 40 balls, breaking Aiden Markram\'s 49-ball record set earlier in the same tournament at the same venue.'
        },
        {
            id: 'cricket_hard_012',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which umpire officiated in a world record 145 Men\'s Test matches before stepping down from the ICC Elite Panel in 2023?',
            options: ['Steve Bucknor', 'Rudi Koertzen', 'Aleem Dar', 'Simon Taufel'],
            answer: 2,
            explanation: 'Pakistan\'s Aleem Dar stood in 145 Tests between 2003 and 2023, surpassing Steve Bucknor\'s record of 128 Tests.'
        },
        {
            id: 'cricket_hard_013',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who won the inaugural ICC Men\'s Player of the Month award in January 2021 when the global monthly accolade was launched?',
            options: ['Joe Root', 'Rishabh Pant', 'Steve Smith', 'Ravi Ashwin'],
            answer: 1,
            explanation: 'Rishabh Pant won the first-ever ICC Player of the Month award for his heroic fourth-innings knocks at Sydney (97) and Brisbane (89*) in January 2021.'
        },
        {
            id: 'cricket_hard_014',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In which year did the ICC officially make the temporary COVID-19 ban on using saliva to shine the ball permanent across international cricket?',
            options: ['2020', '2021', '2022', '2023'],
            answer: 2,
            explanation: 'In October 2022, the ICC Chief Executives\' Committee permanently outlawed the use of saliva to polish cricket balls, permitting only sweat.'
        },
        {
            id: 'cricket_hard_015',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which team became the first in Men\'s T20I history to cross the 300-run mark, posting 314 for 3 against Mongolia at the 2023 Asian Games in Hangzhou?',
            options: ['Afghanistan', 'Nepal', 'India', 'Zimbabwe'],
            answer: 1,
            explanation: 'Nepal shattered international records by scoring 314/3 in 20 overs on September 27, 2023, hitting 26 sixes in the innings.'
        },
        {
            id: 'cricket_hard_016',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who holds the world record for the fastest fifty in T20I history (off just 9 balls) for Nepal against Mongolia in September 2023?',
            options: ['Kushal Malla', 'Rohit Paudel', 'Dipendra Singh Airee', 'Karan KC'],
            answer: 2,
            explanation: 'Dipendra Singh Airee smashed 52 not out off 10 balls, reaching his fifty in 9 deliveries with eight sixes, breaking Yuvraj Singh\'s 12-ball record.'
        },
        {
            id: 'cricket_hard_017',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Namibian batter scored the fastest century in Men\'s T20I history (off 33 deliveries) against Nepal in Kirtipur in February 2024?',
            options: ['Gerhard Erasmus', 'Jan Frylinck', 'Jan Nicol Loftie-Eaton', 'David Wiese'],
            answer: 2,
            explanation: 'Jan Nicol Loftie-Eaton smashed a 33-ball century featuring 11 fours and 8 sixes, breaking Kushal Malla\'s 34-ball record.'
        },
        {
            id: 'cricket_hard_018',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Sri Lankan batter scored an unbeaten 195 to pull off the third-highest run chase in Women\'s ODI history (302) against South Africa in April 2024?',
            options: ['Harshitha Samarawickrama', 'Chamari Athapaththu', 'Vishmi Gunaratne', 'Nilakshi de Silva'],
            answer: 1,
            explanation: 'Sri Lanka captain Chamari Athapaththu hit 195* from 139 balls with 26 fours and 5 sixes in Potchefstroom, the third-highest individual score in Women\'s ODI history.'
        },
        {
            id: 'cricket_hard_019',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'At which venue did India record their lowest innings total in Test cricket history (36 all out) in December 2020?',
            options: ['Melbourne Cricket Ground', 'Adelaide Oval', 'The Gabba, Brisbane', 'Sydney Cricket Ground'],
            answer: 1,
            explanation: 'In the Day/Night pink-ball Test at Adelaide Oval in December 2020, India collapsed from 9/1 overnight to 36 all out against Hazlewood and Cummins.'
        },
        {
            id: 'cricket_hard_020',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Australian pacer took 5 wickets for just 8 runs in 5 overs during India\'s 36 all out collapse at the Adelaide Oval in 2020?',
            options: ['Mitchell Starc', 'Pat Cummins', 'Josh Hazlewood', 'James Pattinson'],
            answer: 2,
            explanation: 'Josh Hazlewood produced lethal seam bowling to take 5 for 8, while Pat Cummins took 4 for 21 to bowl India out for their lowest Test score.'
        },
        {
            id: 'cricket_hard_021',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which team won consecutive Ranji Trophy titles in the 2017-18 and 2018-19 seasons under the captaincy of Faiz Fazal?',
            options: ['Saurashtra', 'Karnataka', 'Vidarbha', 'Delhi'],
            answer: 2,
            explanation: 'Vidarbha won back-to-back Ranji championships, defeating Delhi in the 2017-18 final and Saurashtra in the 2018-19 final under coach Chandrakant Pandit.'
        },
        {
            id: 'cricket_hard_022',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who won the Player of the Tournament award at the 2020 ICC Under-19 Cricket World Cup in South Africa with 400 runs?',
            options: ['Ravi Bishnoi', 'Priyam Garg', 'Yashasvi Jaiswal', 'Akbar Ali'],
            answer: 2,
            explanation: 'Yashasvi Jaiswal was the standout batter of the 2020 U-19 World Cup, scoring 400 runs in 6 innings at an average of 133.33 with one century and four fifties.'
        },
        {
            id: 'cricket_hard_023',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which country defeated India in a tense rain-affected final in Potchefstroom to win the 2020 ICC Under-19 World Cup?',
            options: ['Australia', 'Pakistan', 'Bangladesh', 'South Africa'],
            answer: 2,
            explanation: 'Bangladesh U-19, captained by wicketkeeper Akbar Ali, defeated India by 3 wickets (DLS method) to win their nation\'s first ICC World Cup title at any level.'
        },
        {
            id: 'cricket_hard_024',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained India to an undefeated title triumph in the 2018 ICC Under-19 Cricket World Cup in New Zealand?',
            options: ['Shubman Gill', 'Prithvi Shaw', 'Shivam Mavi', 'Kamlesh Nagarkoti'],
            answer: 1,
            explanation: 'Prithvi Shaw led India U-19 to glory in 2018, beating Australia by 8 wickets in the final at Mount Maunganui.'
        },
        {
            id: 'cricket_hard_025',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who served as the head coach of the triumphant Indian team at the 2018 ICC Under-19 Cricket World Cup?',
            options: ['VVS Laxman', 'Rahul Dravid', 'Paras Mhambrey', 'WV Raman'],
            answer: 1,
            explanation: 'Rahul Dravid served as the head coach of India A and India U-19 teams from 2015 to 2019, mentoring players like Gill, Shaw, and Pant.'
        },
        {
            id: 'cricket_hard_026',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which medium-pacer was handed the ball by MS Dhoni to bowl the historic final over of the 2007 ICC World Twenty20 final against Pakistan?',
            options: ['Sreesanth', 'Harbhajan Singh', 'Joginder Sharma', 'Irfan Pathan'],
            answer: 2,
            explanation: 'Haryana all-rounder Joginder Sharma defended 13 runs in the final over at the Wanderers in Johannesburg, having Misbah caught on the third ball.'
        },
        {
            id: 'cricket_hard_027',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who took the famous catch at short fine-leg to dismiss Misbah-ul-Haq and crown India champions of the 2007 ICC World Twenty20?',
            options: ['Yuvraj Singh', 'Dinesh Karthik', 'Sreesanth', 'Robin Uthappa'],
            answer: 2,
            explanation: 'Sreesanth safely held on to Misbah\'s scooped shot at short fine-leg, prompting Ravi Shastri\'s famous commentary call: \'Sreesanth takes it! India win!\''
        },
        {
            id: 'cricket_hard_028',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the overall highest run-scorer in the inaugural 2007 ICC World Twenty20 with 265 runs at an average of 88.33?',
            options: ['Gautam Gambhir', 'Matthew Hayden', 'Misbah-ul-Haq', 'Yuvraj Singh'],
            answer: 1,
            explanation: 'Australian opener Matthew Hayden scored 265 runs in 6 innings with four half-centuries, leading Gautam Gambhir (227 runs).'
        },
        {
            id: 'cricket_hard_029',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian batter scored an unbeaten 91 in Brisbane to seal India\'s historic 2008 Commonwealth Bank (CB) Series victory over Australia?',
            options: ['Gautam Gambhir', 'Rohit Sharma', 'Sachin Tendulkar', 'MS Dhoni'],
            answer: 2,
            explanation: 'Sachin Tendulkar followed his unbeaten 117 in the first final in Sydney with 91 in the second final in Brisbane to seal India\'s first-ever tri-series triumph in Australia.'
        },
        {
            id: 'cricket_hard_030',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which swing bowler took 4 for 46 in the second CB Series final in Brisbane in 2008 to bowl India to victory?',
            options: ['Ishant Sharma', 'Praveen Kumar', 'Shanthakumaran Sreesanth', 'Munaf Patel'],
            answer: 1,
            explanation: 'Praveen Kumar dismissed Adam Gilchrist, Ricky Ponting, and Michael Clarke in an outstanding opening spell to restrict Australia to 249.'
        },
        {
            id: 'cricket_hard_031',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who became the first Indian bowler to claim a 6-wicket haul in Men\'s T20I cricket (6/25 against England in Bengaluru in February 2017)?',
            options: ['Ravichandran Ashwin', 'Bhuvneshwar Kumar', 'Yuzvendra Chahal', 'Kuldeep Yadav'],
            answer: 2,
            explanation: 'Leg-spinner Yuzvendra Chahal took 6 wickets for 25 runs in 4 overs at the M. Chinnaswamy Stadium, dismantling England from 119/2 to 127 all out.'
        },
        {
            id: 'cricket_hard_032',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler became the fastest in ODI history to reach 100 wickets, taking just 44 matches to achieve the milestone in March 2018?',
            options: ['Mitchell Starc', 'Saqlain Mushtaq', 'Rashid Khan', 'Shaheen Shah Afridi'],
            answer: 2,
            explanation: 'Rashid Khan took his 100th ODI wicket in his 44th match during the ICC Cricket World Cup Qualifier final against the West Indies in Harare.'
        },
        {
            id: 'cricket_hard_033',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Virender Sehwag scored the highest individual score by an Indian in Test history (319) in 2008 against which opposition?',
            options: ['Pakistan', 'Australia', 'South Africa', 'Sri Lanka'],
            answer: 2,
            explanation: 'Virender Sehwag hammered 319 off 304 deliveries against South Africa at the M. A. Chidambaram Stadium in Chennai in March 2008, his second Test triple hundred.'
        },
        {
            id: 'cricket_hard_034',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who is the only Indian batter other than Virender Sehwag to score a triple century in Test cricket (303* vs England in Chennai in December 2016)?',
            options: ['Virat Kohli', 'Rohit Sharma', 'Karun Nair', 'Cheteshwar Pujara'],
            answer: 2,
            explanation: 'Karun Nair converted his maiden Test century into an unbeaten 303 at Chepauk in his third Test match, leading India to a total of 759/7 declared.'
        },
        {
            id: 'cricket_hard_035',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which cricket ground hosted the first-ever Day/Night Test match played under floodlights with a pink Kookaburra ball in November 2015?',
            options: ['Melbourne Cricket Ground', 'The Gabba, Brisbane', 'Adelaide Oval', 'Sydney Cricket Ground'],
            answer: 2,
            explanation: 'The Adelaide Oval hosted the historic first Day/Night Test between Australia and New Zealand from November 27 to 29, 2015, which Australia won by 3 wickets.'
        },
        {
            id: 'cricket_hard_036',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which two nations competed in the first-ever Day/Night pink-ball Test match in Adelaide in November 2015?',
            options: ['England and Australia', 'Australia and New Zealand', 'South Africa and Australia', 'India and Australia'],
            answer: 1,
            explanation: 'Australia and New Zealand contested the maiden Day/Night Test match in Adelaide, with Mitchell Starc bowling the first-ever pink ball delivery to Martin Guptill.'
        },
        {
            id: 'cricket_hard_037',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Against which team did India play their first-ever pink-ball Day/Night Test match at Eden Gardens, Kolkata in November 2019?',
            options: ['South Africa', 'West Indies', 'Bangladesh', 'Sri Lanka'],
            answer: 2,
            explanation: 'India hosted Bangladesh at Eden Gardens from November 22 to 24, 2019, winning by an innings and 46 runs inside three days.'
        },
        {
            id: 'cricket_hard_038',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who scored India\'s first century in a Day/Night pink-ball Test match, scoring 136 against Bangladesh in Kolkata in 2019?',
            options: ['Cheteshwar Pujara', 'Ajinkya Rahane', 'Virat Kohli', 'Rohit Sharma'],
            answer: 2,
            explanation: 'India captain Virat Kohli scored a masterclass 136 off 194 balls at Eden Gardens, his 27th Test century and India\'s first with the pink ball.'
        },
        {
            id: 'cricket_hard_039',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Sri Lankan leg-spinner took a hat-trick against South Africa in Sharjah during the 2021 ICC Men\'s T20 World Cup?',
            options: ['Wanindu Hasaranga', 'Maheesh Theekshana', 'Akila Dananjaya', 'Jeffrey Vandersay'],
            answer: 0,
            explanation: 'Wanindu Hasaranga dismissed Aiden Markram, Temba Bavuma, and Dwaine Pretorius across the 15th and 18th overs in Sharjah.'
        },
        {
            id: 'cricket_hard_040',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Ireland all-rounder took four wickets in four balls against the Netherlands in the 2021 T20 World Cup in Abu Dhabi?',
            options: ['Mark Adair', 'Josh Little', 'Curtis Campher', 'Craig Young'],
            answer: 2,
            explanation: 'Curtis Campher dismissed Colin Ackermann, Ryan ten Doeschate, Scott Edwards, and Roelof van der Merwe in consecutive balls on October 18, 2021.'
        },
        {
            id: 'cricket_hard_041',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Australian all-rounder scored the fastest double century in Women\'s Test history (off 248 balls) against South Africa in Perth in 2024?',
            options: ['Ellyse Perry', 'Tahlia McGrath', 'Annabel Sutherland', 'Ashleigh Gardner'],
            answer: 2,
            explanation: 'Annabel Sutherland scored 210 off 256 balls at the WACA in Perth in February 2024, reaching 200 off 248 balls to break Karen Rolton\'s long-standing record.'
        },
        {
            id: 'cricket_hard_042',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the 2017 ICC Champions Trophy final after scoring a match-winning 114 for Pakistan against India?',
            options: ['Azhar Ali', 'Mohammad Amir', 'Fakhar Zaman', 'Hasan Ali'],
            answer: 2,
            explanation: 'Left-handed opener Fakhar Zaman scored 114 off 106 balls after being reprieved off a Jasprit Bumrah no-ball early in his innings at The Oval.'
        },
        {
            id: 'cricket_hard_043',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Pakistani fast bowler dismissed Rohit Sharma (0), Virat Kohli (5), and Shikhar Dhawan (21) in the 2017 ICC Champions Trophy final?',
            options: ['Junaid Khan', 'Mohammad Amir', 'Hasan Ali', 'Wahab Riaz'],
            answer: 1,
            explanation: 'Mohammad Amir bowled a sensational opening spell of 3 for 16 in 6 overs to rip through India\'s top order and seal a 180-run win for Pakistan.'
        },
        {
            id: 'cricket_hard_044',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Tournament and awarded the Golden Ball (13 wickets) in the 2017 ICC Champions Trophy?',
            options: ['Josh Hazlewood', 'Hasan Ali', 'Bhuvneshwar Kumar', 'Adil Rashid'],
            answer: 1,
            explanation: 'Pakistan pacer Hasan Ali picked up 13 wickets at an average of 14.69 across five games to power Pakistan to their maiden Champions Trophy title.'
        },
        {
            id: 'cricket_hard_045',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'How many times was Sachin Tendulkar dropped by Pakistan\'s fielders during his vital knock of 85 in the 2011 World Cup semi-final at Mohali?',
            options: ['2 times', '3 times', '4 times', '5 times'],
            answer: 2,
            explanation: 'Tendulkar was dropped on 27, 45, 70, and 81 (by Misbah, Younis, Kamran Akmal, and Umar Akmal) and survived an lbw review on his way to 85.'
        },
        {
            id: 'cricket_hard_046',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the high-stakes 2011 ICC Cricket World Cup semi-final between India and Pakistan at Mohali?',
            options: ['Wahab Riaz', 'Sachin Tendulkar', 'Virender Sehwag', 'Munaf Patel'],
            answer: 1,
            explanation: 'Sachin Tendulkar\'s resilient 85 anchored India\'s total of 260/9, earning him Player of the Match honors despite Wahab Riaz\'s 5/46 for Pakistan.'
        },
        {
            id: 'cricket_hard_047',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Sri Lankan batter scored an unbeaten 103 off 88 balls in the 2011 ICC Cricket World Cup final at the Wankhede Stadium?',
            options: ['Kumar Sangakkara', 'Mahela Jayawardene', 'Tillakaratne Dilshan', 'Thilan Samaraweera'],
            answer: 1,
            explanation: 'Mahela Jayawardene scored a sublime century to take Sri Lanka to 274/6, becoming the only batter to score a century in a Men\'s World Cup final and end up on the losing side.'
        },
        {
            id: 'cricket_hard_048',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler dismissed both Virender Sehwag (lbw for 0) and Sachin Tendulkar (caught behind for 18) early in the 2011 World Cup final?',
            options: ['Nuwan Kulasekara', 'Muttiah Muralitharan', 'Lasith Malinga', 'Thisara Perera'],
            answer: 2,
            explanation: 'Lasith Malinga silenced the Wankhede Stadium crowd with two lethal strikes to reduce India to 31 for 2 in the seventh over of the chase.'
        },
        {
            id: 'cricket_hard_049',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who top-scored for India with an invaluable 97 runs off 122 balls in the 2011 ICC Cricket World Cup final against Sri Lanka?',
            options: ['Sachin Tendulkar', 'Gautam Gambhir', 'MS Dhoni', 'Virat Kohli'],
            answer: 1,
            explanation: 'Gautam Gambhir revived India from 31/2 by stitching crucial partnerships with Virat Kohli and MS Dhoni, departing for 97 when India were on 223/4.'
        },
        {
            id: 'cricket_hard_050',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the 2011 World Cup quarter-final in Ahmedabad, halting Australia\'s 12-year unbeaten World Cup streak?',
            options: ['Ricky Ponting', 'Suresh Raina', 'Yuvraj Singh', 'Zaheer Khan'],
            answer: 2,
            explanation: 'Yuvraj Singh took 2 for 44 with his left-arm spin and scored an unbeaten 57 from 65 balls to end Australia\'s run of 34 consecutive World Cup matches without defeat.'
        },
        {
            id: 'cricket_hard_051',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Australian pacer bowled Ben Stokes with a legendary dipping reverse-swing yorker at Lord\'s in the 2019 World Cup group stage?',
            options: ['Pat Cummins', 'Mitchell Starc', 'Jason Behrendorff', 'Nathan Coulter-Nile'],
            answer: 1,
            explanation: 'Mitchell Starc bowled a 145 km/h reverse-swinging yorker that clattered into the base of off-stump, producing one of the most iconic dismissals in World Cup history.'
        },
        {
            id: 'cricket_hard_052',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first player in Indian Premier League history to take two hat-tricks in a single season (2009 for Kings XI Punjab)?',
            options: ['Amit Mishra', 'Yuvraj Singh', 'Pravin Tambe', 'Sunil Narine'],
            answer: 1,
            explanation: 'Yuvraj Singh took two hat-tricks in IPL 2009 in South Africa, first against Royal Challengers Bangalore in Durban and second against Deccan Chargers in Johannesburg.'
        },
        {
            id: 'cricket_hard_053',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the leading wicket-taker (Purple Cap winner) in the inaugural 2008 IPL season with 22 wickets in 11 matches?',
            options: ['Shane Warne', 'Sohail Tanvir', 'Sreesanth', 'Glenn McGrath'],
            answer: 1,
            explanation: 'Pakistani left-arm seamer Sohail Tanvir claimed 22 wickets at an average of 12.09 for champions Rajasthan Royals in the 2008 season.'
        },
        {
            id: 'cricket_hard_054',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who won the Orange Cap as the highest run-scorer in the inaugural 2008 Indian Premier League season with 616 runs?',
            options: ['Gautam Gambhir', 'Sanath Jayasuriya', 'Shaun Marsh', 'Shane Watson'],
            answer: 2,
            explanation: 'Shaun Marsh scored 616 runs in just 11 matches for Kings XI Punjab at an astonishing average of 68.44 with one hundred and five fifties.'
        },
        {
            id: 'cricket_hard_055',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which franchise holds the unwanted record for the lowest team total in IPL history (49 all out against KKR at Eden Gardens in April 2017)?',
            options: ['Delhi Daredevils', 'Royal Challengers Bangalore', 'Rajasthan Royals', 'Sunrisers Hyderabad'],
            answer: 1,
            explanation: 'Royal Challengers Bangalore were bundled out for 49 in 9.4 overs chasing 132, with no batter reaching double figures against KKR\'s pace quartet.'
        },
        {
            id: 'cricket_hard_056',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In the 2019 IPL final in Hyderabad, which bowler defended 9 runs in the final over to seal a 1-run victory for Mumbai Indians over CSK?',
            options: ['Jasprit Bumrah', 'Hardik Pandya', 'Lasith Malinga', 'Mitchell McClenaghan'],
            answer: 2,
            explanation: 'Lasith Malinga defended 9 runs off the 20th over, trapping Shardul Thakur lbw with a slow off-cutter yorker on the final delivery to secure MI\'s 4th title.'
        },
        {
            id: 'cricket_hard_057',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was trapped lbw by Lasith Malinga on the final ball of the 2019 IPL final when CSK needed 2 runs to win?',
            options: ['Ravindra Jadeja', 'Dwayne Bravo', 'Shardul Thakur', 'Deepak Chahar'],
            answer: 2,
            explanation: 'Shardul Thakur missed a brilliantly disguised slower yorker from Malinga and was struck plumb in front of the stumps as MI won by 1 run.'
        },
        {
            id: 'cricket_hard_058',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which two teams contested the first-ever match in IPL history to feature two Super Overs on October 18, 2020, in Dubai?',
            options: ['Mumbai Indians and Kings XI Punjab', 'Kolkata Knight Riders and Sunrisers Hyderabad', 'Delhi Capitals and Kings XI Punjab', 'Rajasthan Royals and Royal Challengers Bangalore'],
            answer: 0,
            explanation: 'After the main game and the first Super Over both ended in ties (5 runs each), Kings XI Punjab won the second Super Over against Mumbai Indians.'
        },
        {
            id: 'cricket_hard_059',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler conceded only 11 runs in the second Super Over for Kings XI Punjab against Mumbai Indians\' Pollard and Hardik Pandya in 2020?',
            options: ['Mohammed Shami', 'Chris Jordan', 'Arshdeep Singh', 'Ravi Bishnoi'],
            answer: 1,
            explanation: 'Chris Jordan bowled the second Super Over for KXIP, keeping Mumbai Indians to 11/1 before Mayank Agarwal and Chris Gayle chased it down in 4 balls.'
        },
        {
            id: 'cricket_hard_060',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler became the first in IPL history to take a 5-wicket haul against Mumbai Indians (5/27 for RCB in Chennai in April 2021)?',
            options: ['Mohammed Siraj', 'Harshal Patel', 'Yuzvendra Chahal', 'Kyle Jamieson'],
            answer: 1,
            explanation: 'Harshal Patel claimed 5 for 27 in the IPL 2021 season opener in Chennai, becoming the first bowler ever to take a five-for against Mumbai Indians.'
        },
        {
            id: 'cricket_hard_061',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained the Netherlands team that caused a seismic upset by defeating South Africa by 13 runs at Adelaide in the 2022 T20 World Cup?',
            options: ['Pieter Seelaar', 'Scott Edwards', 'Colin Ackermann', 'Bas de Leede'],
            answer: 1,
            explanation: 'Wicketkeeper-captain Scott Edwards led the Netherlands to a historic victory over South Africa on November 6, 2022, knocking the Proteas out of the tournament.'
        },
        {
            id: 'cricket_hard_062',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Ireland batter scored a 50-ball century against England in Bangalore in 2011 to complete the highest successful run chase in World Cup history at the time?',
            options: ['William Porterfield', 'Ed Joyce', 'Kevin O\'Brien', 'Niall O\'Brien'],
            answer: 2,
            explanation: 'Kevin O\'Brien smashed 113 off 63 balls with 13 fours and 6 sixes, reaching his hundred off 50 balls as Ireland chased down England\'s 327.'
        },
        {
            id: 'cricket_hard_063',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who scored 129 not out against Australia at the Wankhede Stadium in November 2023 to become Afghanistan\'s first-ever Men\'s ODI World Cup centurion?',
            options: ['Rahmanullah Gurbaz', 'Hashmatullah Shahidi', 'Ibrahim Zadran', 'Rahmat Shah'],
            answer: 2,
            explanation: 'Opener Ibrahim Zadran batted 143 deliveries to score an unbeaten 129, guiding Afghanistan to 291/5 against Australia in Mumbai.'
        },
        {
            id: 'cricket_hard_064',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Associate member nation shocked Bangladesh 2-1 in a three-match bilateral T20I series at Prairie View, Texas in May 2024?',
            options: ['Canada', 'United States', 'Nepal', 'Netherlands'],
            answer: 1,
            explanation: 'The United States men\'s team won the first two T20Is by 5 wickets and 6 runs to seal a historic first series victory over a Full Member.'
        },
        {
            id: 'cricket_hard_065',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which former New Zealand all-rounder, who once hit a 36-ball ODI century, represented the United States in the 2024 ICC Men\'s T20 World Cup?',
            options: ['Jesse Ryder', 'Corey Anderson', 'Colin de Grandhomme', 'Luke Ronchi'],
            answer: 1,
            explanation: 'Corey Anderson qualified for the USA after fulfilling the three-year ICC residency requirement and played in USA\'s run to the Super 8s in 2024.'
        },
        {
            id: 'cricket_hard_066',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian umpire was inducted into the ICC Elite Panel of Umpires in June 2020 at the age of 36, becoming its youngest member at the time?',
            options: ['Sundaram Ravi', 'Anil Chaudhary', 'Nitin Menon', 'Virender Sharma'],
            answer: 2,
            explanation: 'Madhya Pradesh\'s Nitin Menon became the third Indian umpire after S. Venkataraghavan and S. Ravi to be inducted into the ICC Elite Panel.'
        },
        {
            id: 'cricket_hard_067',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In which ICC tournament was the 60-second stop-clock rule between overs first made a mandatory permanent fixture across Men\'s white-ball cricket?',
            options: ['2023 ICC Cricket World Cup', '2024 ICC Men\'s T20 World Cup', '2022 ICC Men\'s T20 World Cup', '2023 Asia Cup'],
            answer: 1,
            explanation: 'The ICC announced in March 2024 that the stop clock would become permanent in Men\'s ODIs and T20Is starting with the June 2024 Men\'s T20 World Cup.'
        },
        {
            id: 'cricket_hard_068',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Under the ICC stop-clock regulations, what penalty is imposed on the fielding team if they fail to start the next over within 60 seconds three times in an innings?',
            options: ['One fewer fielder outside the circle', 'A 5-run penalty awarded to batting side', 'A free hit on the next ball', 'The captain is banned from bowling'],
            answer: 1,
            explanation: 'After two warnings, the third violation in an innings incurs a 5-run penalty awarded to the batting side by the on-field umpires.'
        },
        {
            id: 'cricket_hard_069',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Under current ICC Test Match Playing Conditions, how many unsuccessful player reviews are permitted per team per innings?',
            options: ['1 review', '2 reviews', '3 reviews', 'Unlimited'],
            answer: 2,
            explanation: 'Each team in a Test match is allowed three unsuccessful player reviews per innings, increased from two as a COVID-19 adjustment and retained thereafter.'
        },
        {
            id: 'cricket_hard_070',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian legendary fast bowler retired from international cricket at Lord\'s in September 2022 as the all-time leading wicket-taker in Women\'s ODIs (255 wickets)?',
            options: ['Diana Edulji', 'Shikha Pandey', 'Jhulan Goswami', 'Amita Sharma'],
            answer: 2,
            explanation: 'Jhulan Goswami retired with 255 wickets in 204 ODIs and 355 international wickets overall, culminating in a 3-0 series whitewash of England at Lord\'s.'
        },
        {
            id: 'cricket_hard_071',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian batting stalwart retired in June 2022 as the all-time highest run-getter in Women\'s ODI cricket history with 7,805 runs?',
            options: ['Anjum Chopra', 'Smriti Mandhana', 'Mithali Raj', 'Harmanpreet Kaur'],
            answer: 2,
            explanation: 'Mithali Raj represented India for 23 years (1999â€“2022), scoring 7,805 ODI runs at an average of 50.68 with seven centuries and 64 fifties.'
        },
        {
            id: 'cricket_hard_072',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which batter struck a staggering 171 not out off 115 balls with 20 fours and 7 sixes against Australia in the 2017 ICC Women\'s World Cup semi-final at Derby?',
            options: ['Smriti Mandhana', 'Harmanpreet Kaur', 'Veda Krishnamurthy', 'Mithali Raj'],
            answer: 1,
            explanation: 'Harmanpreet Kaur played one of the most destructive innings in Women\'s ODI history to power India to 281/4 in a rain-shortened 42-over contest.'
        },
        {
            id: 'cricket_hard_073',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which English medium-pacer took 6 for 46 to trigger India\'s collapse from 191/3 to 219 all out in the 2017 ICC Women\'s World Cup final at Lord\'s?',
            options: ['Katherine Sciver-Brunt', 'Anya Shrubsole', 'Nat Sciver-Brunt', 'Alex Hartley'],
            answer: 1,
            explanation: 'Anya Shrubsole took five wickets in 19 balls during the final overs at Lord\'s to win the World Cup for England by 9 runs and earn Player of the Match.'
        },
        {
            id: 'cricket_hard_074',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which nation won the gold medal in Women\'s T20 cricket at the 2022 Commonwealth Games in Birmingham by defeating India in the final?',
            options: ['England', 'New Zealand', 'Australia', 'South Africa'],
            answer: 2,
            explanation: 'Australia held their nerve at Edgbaston to defeat India by 9 runs in August 2022, securing the inaugural Commonwealth Games women\'s cricket gold medal.'
        },
        {
            id: 'cricket_hard_075',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained the Indian Men\'s cricket team that won the gold medal at the 19th Asian Games in Hangzhou, China in October 2023?',
            options: ['Shikhar Dhawan', 'Ruturaj Gaikwad', 'Tilak Varma', 'Washington Sundar'],
            answer: 1,
            explanation: 'Ruturaj Gaikwad led a young Indian squad to the Asian Games gold medal, with India declared winners in the rain-abandoned final against Afghanistan based on their higher T20I ranking.'
        },
        {
            id: 'cricket_hard_076',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian opener equaled the world record by scoring seven consecutive fifty-plus scores in Test cricket in 2017?',
            options: ['Murali Vijay', 'KL Rahul', 'Shikhar Dhawan', 'Cheteshwar Pujara'],
            answer: 1,
            explanation: 'KL Rahul hit seven consecutive half-centuries against Australia and Sri Lanka between March and August 2017, matching Everton Weekes, Andy Flower, and Shivnarine Chanderpaul.'
        },
        {
            id: 'cricket_hard_077',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first batter in cricket history to reach 10,000 runs in Twenty20 cricket, achieving the milestone in April 2017 playing for RCB?',
            options: ['Brendon McCullum', 'Kieron Pollard', 'Chris Gayle', 'David Warner'],
            answer: 2,
            explanation: 'Chris Gayle reached 10,000 T20 runs during his 77 against Gujarat Lions in Rajkot on April 18, 2017, finishing his career with over 14,000 T20 runs.'
        },
        {
            id: 'cricket_hard_078',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In the 2012 ICC World Twenty20 Super Eight match in Pallekele, which West Indies spinner conceded only 2 runs in a Super Over to defeat New Zealand?',
            options: ['Samuel Badree', 'Sunil Narine', 'Chris Gayle', 'Sulieman Benn'],
            answer: 1,
            explanation: 'Sunil Narine gave away just two singles and took the wicket of Martin Guptill to defend West Indies\' 18 runs in the tiebreaker.'
        },
        {
            id: 'cricket_hard_079',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which cricketer won his third Most Valuable Player (MVP) award in IPL history after a sensational all-round season for KKR in 2024?',
            options: ['Andre Russell', 'Sunil Narine', 'Virat Kohli', 'Shane Watson'],
            answer: 1,
            explanation: 'Sunil Narine became the first player to win three IPL MVP awards (2012, 2018, and 2024) after scoring 488 runs at a strike rate of 180.74 and taking 17 wickets in IPL 2024.'
        },
        {
            id: 'cricket_hard_080',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which franchise was bowled out for 113 in the 2024 IPL final at Chepauk, Chennai, the lowest team score in an IPL final?',
            options: ['Rajasthan Royals', 'Sunrisers Hyderabad', 'Delhi Capitals', 'Royal Challengers Bengaluru'],
            answer: 1,
            explanation: 'Sunrisers Hyderabad were dismantled by KKR\'s bowling attack for 113 in 18.3 overs on May 26, 2024, eclipsing Chennai Super Kings\' 125/9 in 2013.'
        },
        {
            id: 'cricket_hard_081',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained Kolkata Knight Riders to their third IPL title in 2024, defeating Sunrisers Hyderabad by 8 wickets in Chennai?',
            options: ['Nitish Rana', 'Shreyas Iyer', 'Andre Russell', 'Venkatesh Iyer'],
            answer: 1,
            explanation: 'Shreyas Iyer led KKR to the 2024 title, becoming the first captain in IPL history to lead two different franchises to an IPL final (Delhi Capitals in 2020 and KKR in 2024).'
        },
        {
            id: 'cricket_hard_082',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who served as the team mentor of Kolkata Knight Riders during their dominant 2024 IPL championship campaign before taking over as India head coach?',
            options: ['Chandrakant Pandit', 'Jacques Kallis', 'Gautam Gambhir', 'Brendon McCullum'],
            answer: 2,
            explanation: 'Former title-winning captain Gautam Gambhir returned as KKR mentor for IPL 2024, steering them to the trophy before being appointed India head coach in July 2024.'
        },
        {
            id: 'cricket_hard_083',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler won the Player of the Match award in the 2024 IPL final after recording figures of 2 for 14 in 3 overs for KKR?',
            options: ['Sunil Narine', 'Mitchell Starc', 'Harshit Rana', 'Andre Russell'],
            answer: 1,
            explanation: 'Mitchell Starc dismissed Abhishek Sharma with an unplayable outswinger in the first over and later removed Rahul Tripathi to earn Player of the Match in the final.'
        },
        {
            id: 'cricket_hard_084',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Australian spinner recorded figures of 7 for 83 against India at Pune in February 2017 to snap India\'s 19-match unbeaten Test streak?',
            options: ['Nathan Lyon', 'Steve O\'Keefe', 'Ashton Agar', 'Mitchell Swepson'],
            answer: 1,
            explanation: 'Left-arm spinner Steve O\'Keefe took 6 for 35 in both innings (match figures 12 for 70) to bowl Australia to a 333-run victory on a turning pitch in Pune.'
        },
        {
            id: 'cricket_hard_085',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first bowler to take 100 wickets in Men\'s T20 International cricket history, reaching the milestone against New Zealand in 2019?',
            options: ['Shahid Afridi', 'Lasith Malinga', 'Shakib Al Hasan', 'Rashid Khan'],
            answer: 1,
            explanation: 'Sri Lankan legend Lasith Malinga became the first bowler to reach 100 T20I wickets during his four-in-four wicket spell against New Zealand at Pallekele on September 6, 2019.'
        },
        {
            id: 'cricket_hard_086',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian batter holds the record for the highest individual score in IPL history by a captain (132* off 69 balls against RCB in Dubai in 2020)?',
            options: ['Virat Kohli', 'Rohit Sharma', 'KL Rahul', 'Sanju Samson'],
            answer: 2,
            explanation: 'KL Rahul smashed an unbeaten 132 for Kings XI Punjab against RCB on September 24, 2020, setting the record for the highest score by an Indian captain in the IPL.'
        },
        {
            id: 'cricket_hard_087',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was India\'s leading wicket-taker in their title-winning 2007 ICC World Twenty20 campaign with 12 wickets in 7 matches?',
            options: ['Irfan Pathan', 'RP Singh', 'Sreesanth', 'Harbhajan Singh'],
            answer: 1,
            explanation: 'Left-arm pacer RP Singh claimed 12 wickets at an average of 12.66 and economy of 6.33, including 3 for 26 in the final against Pakistan.'
        },
        {
            id: 'cricket_hard_088',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was awarded the Player of the Match in the 2007 ICC World Twenty20 final for his figures of 3 for 16 in 4 overs against Pakistan?',
            options: ['Gautam Gambhir', 'RP Singh', 'Irfan Pathan', 'Joginder Sharma'],
            answer: 2,
            explanation: 'Irfan Pathan picked up the vital wickets of Shoaib Malik, Shahid Afridi, and Yasir Arafat to restrict Pakistan and win Player of the Final.'
        },
        {
            id: 'cricket_hard_089',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In which year did both Ireland and Afghanistan play their historic inaugural Men\'s Test matches?',
            options: ['2017', '2018', '2019', '2020'],
            answer: 1,
            explanation: 'Ireland played their first Test against Pakistan in Malahide in May 2018, and Afghanistan played their first Test against India in Bengaluru in June 2018.'
        },
        {
            id: 'cricket_hard_090',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who became the first batter from Afghanistan to score a century in Test cricket (102 against Bangladesh in Chattogram in September 2019)?',
            options: ['Asghar Afghan', 'Mohammad Nabi', 'Rahmat Shah', 'Hashmatullah Shahidi'],
            answer: 2,
            explanation: 'Rahmat Shah carved his name into cricket history by scoring 102 off 187 balls on Day 1 against Bangladesh, Afghanistan\'s maiden Test century.'
        },
        {
            id: 'cricket_hard_091',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which leg-spinner took match figures of 11 for 104 and scored a fifty to captain Afghanistan to a historic 224-run Test win over Bangladesh in 2019?',
            options: ['Mujeeb Ur Rahman', 'Qais Ahmad', 'Rashid Khan', 'Mohammad Nabi'],
            answer: 2,
            explanation: 'Rashid Khan took 5/55 and 6/49 alongside a first-innings 51 in Chattogram, becoming the youngest captain to win a Test match and taking 10 wickets.'
        },
        {
            id: 'cricket_hard_092',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which South African fast bowler took 7 for 51 on a flat Nagpur track in February 2010 to bowl South Africa to an innings victory over India?',
            options: ['Morne Morkel', 'Dale Steyn', 'Jacques Kallis', 'Wayne Parnell'],
            answer: 1,
            explanation: 'Dale Steyn produced an exhibition of reverse-swing bowling in Nagpur, taking 7 for 51 in the first innings and 10 wickets in the match.'
        },
        {
            id: 'cricket_hard_093',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian pacer took 6 wickets for 15 runs in 9 overs on Day 1 of the Newlands Test in Cape Town in January 2024?',
            options: ['Jasprit Bumrah', 'Mohammed Siraj', 'Prasidh Krishna', 'Mukesh Kumar'],
            answer: 1,
            explanation: 'Mohammed Siraj bowled unchanged for 9 overs in the morning session, bundling South Africa out for just 55 runs in 23.2 overs.'
        },
        {
            id: 'cricket_hard_094',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'What is the record for the shortest completed Test match in cricket history in terms of balls bowled (642 balls), played in January 2024?',
            options: ['India vs South Africa at Cape Town', 'Australia vs South Africa at Melbourne', 'England vs West Indies at Bridgetown', 'India vs England at Ahmedabad'],
            answer: 0,
            explanation: 'The second Test between South Africa and India at Newlands, Cape Town in January 2024 lasted only 642 balls (107 overs) across five sessions, with India winning by 7 wickets.'
        },
        {
            id: 'cricket_hard_095',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'With their win at Newlands, Cape Town in January 2024, India became the first Asian team to win a Test match at which historic ground?',
            options: ['Wanderers, Johannesburg', 'SuperSport Park, Centurion', 'Newlands, Cape Town', 'Kingsmead, Durban'],
            answer: 2,
            explanation: 'No Asian team had ever won a Test match in Cape Town in over a century of visits until India triumphed by 7 wickets under Rohit Sharma in January 2024.'
        },
        {
            id: 'cricket_hard_096',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the historic Cape Town Test of January 2024 for his first-morning destruction of South Africa?',
            options: ['Jasprit Bumrah', 'Mohammed Siraj', 'Rohit Sharma', 'Aiden Markram'],
            answer: 1,
            explanation: 'Mohammed Siraj\'s career-best 6 for 15 in the first innings earned him the Player of the Match award as India leveled the two-match series 1-1.'
        },
        {
            id: 'cricket_hard_097',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which South African batter scored a defiant 106 off 103 balls on a minefield pitch at Newlands in January 2024 despite no teammate passing 12?',
            options: ['Dean Elgar', 'Aiden Markram', 'Tony de Zorzi', 'David Bedingham'],
            answer: 1,
            explanation: 'Aiden Markram played a solo counter-attacking masterclass of 106, accounting for more than 60 percent of South Africa\'s second-innings total of 176.'
        },
        {
            id: 'cricket_hard_098',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Malaysian bowler holds the world record for the best bowling figures in Men\'s T20I history (7 wickets for 8 runs against China in July 2023)?',
            options: ['Virandeep Singh', 'Syazrul Idrus', 'Pavandeep Singh', 'Sharvin Muniandy'],
            answer: 1,
            explanation: 'Medium-pacer Syazrul Idrus bowled all seven victims clean at Bayuemas Oval in Pandamaran, becoming the first bowler in Men\'s T20Is to claim seven wickets in a game.'
        },
        {
            id: 'cricket_hard_099',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian pacer recorded figures of 6 for 19 at The Oval in July 2022 to bowl England out for 110 in an ODI?',
            options: ['Mohammed Shami', 'Jasprit Bumrah', 'Prasidh Krishna', 'Bhuvneshwar Kumar'],
            answer: 1,
            explanation: 'Jasprit Bumrah produced one of the finest fast-bowling exhibitions in English conditions, taking 6 for 19 in 7.2 overs, India\'s third-best ODI bowling figures.'
        },
        {
            id: 'cricket_hard_100',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian batter scored an unbeaten 254 against South Africa in Pune in October 2019, recording his career-best Test score?',
            options: ['Rohit Sharma', 'Cheteshwar Pujara', 'Mayank Agarwal', 'Virat Kohli'],
            answer: 3,
            explanation: 'Virat Kohli batted 336 balls and struck 33 fours and 2 sixes to score 254 not out, leading India to 601/5 declared and a record 7th Test double hundred.'
        },
        {
            id: 'cricket_hard_101',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who became the first Asian wicketkeeper to score Test centuries in both England and Australia?',
            options: ['MS Dhoni', 'Kumar Sangakkara', 'Rishabh Pant', 'Kamran Akmal'],
            answer: 2,
            explanation: 'Rishabh Pant scored 114 at The Oval in September 2018 and followed it with 159* at the Sydney Cricket Ground in January 2019 to complete the unique feat.'
        },
        {
            id: 'cricket_hard_102',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who holds the record for the highest individual score by an Asian wicketkeeper in Test cricket in Australia (159* at the SCG in January 2019)?',
            options: ['MS Dhoni', 'Farokh Engineer', 'Rishabh Pant', 'Syed Kirmani'],
            answer: 2,
            explanation: 'Rishabh Pant scored an unbeaten 159 off 189 balls with 15 fours and a six, powering India to 622/7 declared in the fourth Test of the 2018-19 series.'
        },
        {
            id: 'cricket_hard_103',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained India to their historic maiden Test series triumph on Australian soil (2-1 in 2018-19)?',
            options: ['Ajinkya Rahane', 'Virat Kohli', 'Rohit Sharma', 'MS Dhoni'],
            answer: 1,
            explanation: 'Virat Kohli became the first Asian captain to win a Test series in Australia after India won in Adelaide and Melbourne and drew in Sydney in 2018-19.'
        },
        {
            id: 'cricket_hard_104',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Series in India\'s landmark 2018-19 Test series win in Australia after scoring 521 runs facing 1,258 balls?',
            options: ['Virat Kohli', 'Cheteshwar Pujara', 'Jasprit Bumrah', 'Rishabh Pant'],
            answer: 1,
            explanation: 'Cheteshwar Pujara grinded down Australia\'s bowling attack across 30 hours at the crease, hitting three centuries (in Adelaide, Melbourne, and Sydney).'
        },
        {
            id: 'cricket_hard_105',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who bowled the final delivery in the 2024 Men\'s T20 World Cup final, dismissing Kagiso Rabada to seal India\'s 7-run victory?',
            options: ['Jasprit Bumrah', 'Arshdeep Singh', 'Hardik Pandya', 'Axar Patel'],
            answer: 2,
            explanation: 'Hardik Pandya defended 16 runs in the 20th over in Barbados, taking the wickets of David Miller and Kagiso Rabada to seal India\'s triumph.'
        },
        {
            id: 'cricket_hard_106',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler finished as the joint-leading wicket-taker of the 2024 ICC Men\'s T20 World Cup alongside Arshdeep Singh with 17 wickets?',
            options: ['Jasprit Bumrah', 'Fazalhaq Farooqi', 'Anrich Nortje', 'Rashid Khan'],
            answer: 1,
            explanation: 'Afghanistan left-arm seamer Fazalhaq Farooqi claimed 17 wickets at an average of 9.41, sharing the tournament lead with India\'s Arshdeep Singh.'
        },
        {
            id: 'cricket_hard_107',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'How many wickets did Jasprit Bumrah take in the 2024 ICC Men\'s T20 World Cup, winning Player of the Tournament with an economy rate of 4.17?',
            options: ['12 wickets', '15 wickets', '17 wickets', '19 wickets'],
            answer: 1,
            explanation: 'Jasprit Bumrah took 15 wickets in 8 matches at an average of 8.26 and economy rate of 4.17, producing pivotal spells against Pakistan, England, and South Africa.'
        },
        {
            id: 'cricket_hard_108',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which nation reached their first-ever ICC World Cup semi-final in cricket history during the 2024 Men\'s T20 World Cup?',
            options: ['United States', 'Afghanistan', 'Netherlands', 'Namibia'],
            answer: 1,
            explanation: 'Afghanistan defeated New Zealand, Australia, and Bangladesh in memorable matches to qualify for their maiden World Cup semi-final in Trinidad.'
        },
        {
            id: 'cricket_hard_109',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained Afghanistan to their historic semi-final berth at the 2024 ICC Men\'s T20 World Cup?',
            options: ['Mohammad Nabi', 'Hashmatullah Shahidi', 'Rashid Khan', 'Rahmanullah Gurbaz'],
            answer: 2,
            explanation: 'Rashid Khan captained Afghanistan through their dream campaign, taking 14 wickets in the tournament including 4/17 against New Zealand and 4/32 against Bangladesh.'
        },
        {
            id: 'cricket_hard_110',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which country won the inaugural ICC Under-19 Women\'s T20 World Cup held in South Africa in January 2023?',
            options: ['Australia', 'England', 'India', 'South Africa'],
            answer: 2,
            explanation: 'India defeated England by 7 wickets in the final at Senwes Park in Potchefstroom on January 29, 2023, bowling England out for 68.'
        },
        {
            id: 'cricket_hard_111',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained the Indian team to victory in the inaugural 2023 ICC Under-19 Women\'s T20 World Cup in South Africa?',
            options: ['Shweta Sehrawat', 'Shafali Verma', 'Richa Ghosh', 'Titas Sadhu'],
            answer: 1,
            explanation: 'Senior India international Shafali Verma was chosen to captain the Under-19 squad and led them to the historic inaugural world title.'
        },
        {
            id: 'cricket_hard_112',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the 2023 ICC Under-19 Women\'s T20 World Cup final after bowling figures of 2 for 6 in 4 overs?',
            options: ['Parshavi Chopra', 'Titas Sadhu', 'Archana Devi', 'Mannat Kashyap'],
            answer: 1,
            explanation: 'Bengal fast bowler Titas Sadhu struck with the fourth ball of the match and bowled two maidens, conceding only 6 runs in her four overs.'
        },
        {
            id: 'cricket_hard_113',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the leading run-scorer in the inaugural 2023 ICC Under-19 Women\'s T20 World Cup with 297 runs at an average of 99.00?',
            options: ['Shafali Verma', 'Grace Scrivens', 'Shweta Sehrawat', 'Eyman Fatima'],
            answer: 2,
            explanation: 'India\'s Shweta Sehrawat topped the run-scoring charts with 297 runs in 7 innings, scoring three half-centuries and staying not out three times.'
        },
        {
            id: 'cricket_hard_114',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who became the first cricketer in Women\'s T20 International history to surpass 4,000 career runs (in October 2023)?',
            options: ['Meg Lanning', 'Suzie Bates', 'Smriti Mandhana', 'Harmanpreet Kaur'],
            answer: 1,
            explanation: 'New Zealand stalwart Suzie Bates was the first woman to cross the 4,000-run milestone in T20Is, playing for the White Ferns since 2007.'
        },
        {
            id: 'cricket_hard_115',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian batter became the second player in Women\'s T20I history to reach 3,000 career runs (achieving the mark in February 2023)?',
            options: ['Mithali Raj', 'Smriti Mandhana', 'Harmanpreet Kaur', 'Shafali Verma'],
            answer: 2,
            explanation: 'India captain Harmanpreet Kaur crossed 3,000 T20I runs during the 2023 T20 World Cup match against Ireland in Gqeberha.'
        },
        {
            id: 'cricket_hard_116',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Afghanistan mystery spinner recorded bowling figures of 5 for 20 against Scotland in Sharjah during the 2021 T20 World Cup?',
            options: ['Rashid Khan', 'Mujeeb Ur Rahman', 'Mohammad Nabi', 'Noor Ahmad'],
            answer: 1,
            explanation: 'Mujeeb Ur Rahman spun out five Scottish batters, including three in his second over, to bowl Scotland out for 60 and set up a 130-run victory.'
        },
        {
            id: 'cricket_hard_117',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which young Indian batter struck consecutive T20I centuries against South Africa (107* in Centurion and 120* in Johannesburg) in November 2024?',
            options: ['Sanju Samson', 'Tilak Varma', 'Abhishek Sharma', 'Rinku Singh'],
            answer: 1,
            explanation: 'Tilak Varma became only the second Indian and fifth batter overall to hit centuries in back-to-back Men\'s T20Is, doing so at age 22.'
        },
        {
            id: 'cricket_hard_118',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first Indian cricketer to hit back-to-back centuries in Men\'s T20 International matches (against Bangladesh and South Africa in late 2024)?',
            options: ['Rohit Sharma', 'Suryakumar Yadav', 'Sanju Samson', 'Tilak Varma'],
            answer: 2,
            explanation: 'Sanju Samson smashed 111 off 47 balls against Bangladesh in Hyderabad in October 2024 and followed it with 107 off 50 balls against South Africa in Durban in November.'
        },
        {
            id: 'cricket_hard_119',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In November 2024, which two Indian batters scored centuries in the exact same T20I innings against South Africa at the Wanderers in Johannesburg?',
            options: ['Rohit Sharma and Virat Kohli', 'Sanju Samson and Tilak Varma', 'Suryakumar Yadav and Hardik Pandya', 'Yashasvi Jaiswal and Shubman Gill'],
            answer: 1,
            explanation: 'Sanju Samson (109* off 56) and Tilak Varma (120* off 47) shared an unbroken 210-run partnership, the highest for any wicket for India in T20Is.'
        },
        {
            id: 'cricket_hard_120',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'What total did India post against South Africa at the Wanderers in November 2024, their highest-ever T20I score on foreign soil?',
            options: ['260 for 5', '271 for 3', '283 for 1', '297 for 6'],
            answer: 2,
            explanation: 'India scored 283/1 in 20 overs at the Wanderers in Johannesburg on November 15, 2024, hitting 23 sixes and winning the match by 135 runs.'
        },
        {
            id: 'cricket_hard_121',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the 2016 ICC World Twenty20 final after scoring 85 not out off 66 balls for the West Indies?',
            options: ['Carlos Brathwaite', 'Marlon Samuels', 'Dwayne Bravo', 'Lendl Simmons'],
            answer: 1,
            explanation: 'Marlon Samuels anchored West Indies\' chase after an early collapse to 11/3, winning his second T20 World Cup Final Player of the Match award after 2012.'
        },
        {
            id: 'cricket_hard_122',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Tournament in the 2016 ICC World Twenty20 hosted by India after scoring 273 runs at an average of 136.50?',
            options: ['Joe Root', 'Virat Kohli', 'Marlon Samuels', 'Tamim Iqbal'],
            answer: 1,
            explanation: 'Virat Kohli won the Player of the Tournament award for the second consecutive T20 World Cup, scoring three half-centuries in 5 innings.'
        },
        {
            id: 'cricket_hard_123',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In which virtual quarter-final in the 2016 World T20 did Virat Kohli play a masterclass knock of 82 not out off 51 balls to knock out Australia?',
            options: ['Wankhede Stadium, Mumbai', 'PCA Stadium, Mohali', 'Eden Gardens, Kolkata', 'Feroz Shah Kotla, Delhi'],
            answer: 1,
            explanation: 'Kohli scored 82* in Mohali on March 27, 2016, adding 67 off 31 balls with MS Dhoni to chase down 161 with five balls remaining.'
        },
        {
            id: 'cricket_hard_124',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Sri Lankan batting icon scored an unbeaten 52 in his final T20I appearance to guide Sri Lanka past India in the 2014 World Twenty20 final?',
            options: ['Mahela Jayawardene', 'Tillakaratne Dilshan', 'Kumar Sangakkara', 'Thisara Perera'],
            answer: 2,
            explanation: 'Kumar Sangakkara was named Player of the Match in the 2014 final in Dhaka after his 52* from 35 balls guided Sri Lanka to a 6-wicket win.'
        },
        {
            id: 'cricket_hard_125',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Tournament in the 2014 ICC World Twenty20 in Bangladesh, scoring an all-time tournament record 319 runs?',
            options: ['Kumar Sangakkara', 'Virat Kohli', 'Rohit Sharma', 'Stephan Myburgh'],
            answer: 1,
            explanation: 'Virat Kohli scored 319 runs in 6 matches at an average of 106.33 with four half-centuries, the most runs ever scored in a single edition of the tournament.'
        },
        {
            id: 'cricket_hard_126',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained Sri Lanka to the 2014 ICC World Twenty20 title after regular captain Dinesh Chandimal was suspended due to slow over rates?',
            options: ['Angelo Mathews', 'Kumar Sangakkara', 'Lasith Malinga', 'Mahela Jayawardene'],
            answer: 2,
            explanation: 'Lasith Malinga took over the captaincy for the semi-final against West Indies and the final against India, leading Sri Lanka to their first T20 World Cup title.'
        },
        {
            id: 'cricket_hard_127',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who holds the record for the highest individual score in Men\'s T20 World Cup history (123 off 58 balls against Bangladesh in Pallekele in 2012)?',
            options: ['Chris Gayle', 'Brendon McCullum', 'Alex Hales', 'Rilee Rossouw'],
            answer: 1,
            explanation: 'Brendon McCullum smashed 11 fours and 7 sixes at Pallekele on September 21, 2012, setting the all-time highest score in Men\'s T20 World Cup matches.'
        },
        {
            id: 'cricket_hard_128',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who is the only batter to score two centuries in ICC Men\'s T20 World Cup history (117 vs South Africa in 2007 and 100* vs England in 2016)?',
            options: ['Chris Gayle', 'Brendon McCullum', 'Mahela Jayawardene', 'Jos Buttler'],
            answer: 0,
            explanation: 'Universe Boss Chris Gayle hit the first century in World T20 history in 2007 in Johannesburg and struck another unbeaten 100 in Mumbai in 2016.'
        },
        {
            id: 'cricket_hard_129',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which South African bowler took a hat-trick in the final over against England in Sharjah in the 2021 ICC Men\'s T20 World Cup?',
            options: ['Anrich Nortje', 'Kagiso Rabada', 'Tabraiz Shamsi', 'Dwaine Pretorius'],
            answer: 1,
            explanation: 'Kagiso Rabada dismissed Chris Woakes, Eoin Morgan, and Chris Jordan on the first three balls of the 20th over in Sharjah on November 6, 2021.'
        },
        {
            id: 'cricket_hard_130',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who captained England to their second Men\'s T20 World Cup title in Australia in November 2022?',
            options: ['Eoin Morgan', 'Jos Buttler', 'Ben Stokes', 'Moeen Ali'],
            answer: 1,
            explanation: 'Jos Buttler took over from Eoin Morgan earlier in 2022 and guided England to the championship, defeating Pakistan by 5 wickets in the final at the MCG.'
        },
        {
            id: 'cricket_hard_131',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In the 2022 T20 World Cup semi-final at Adelaide, England chased down India\'s 168 without losing a wicket. What was the opening partnership?',
            options: ['150 runs', '160 runs', '170 runs', '175 runs'],
            answer: 2,
            explanation: 'Jos Buttler (80* off 49) and Alex Hales (86* off 47) shared an unbroken 170-run opening stand in 16 overs, the highest partnership in T20 World Cup history.'
        },
        {
            id: 'cricket_hard_132',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler took a hat-trick in a maiden 20th over for Rising Pune Supergiant against Sunrisers Hyderabad in IPL 2017?',
            options: ['Shardul Thakur', 'Jaydev Unadkat', 'Daniel Christian', 'Imran Tahir'],
            answer: 1,
            explanation: 'Jaydev Unadkat bowled a maiden 20th over and took a hat-trick, dismissing Bipul Sharma, Rashid Khan, and Bhuvneshwar Kumar in Hyderabad.'
        },
        {
            id: 'cricket_hard_133',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who is the only bowler to take three hat-tricks in Indian Premier League history (for Delhi Daredevils in 2008, Deccan Chargers in 2009, and SRH in 2013)?',
            options: ['Yuvraj Singh', 'Sunil Narine', 'Amit Mishra', 'Lasith Malinga'],
            answer: 2,
            explanation: 'Leg-spinner Amit Mishra is the only player with three IPL hat-tricks, achieving them for three different franchises across six seasons.'
        },
        {
            id: 'cricket_hard_134',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which bowler claimed the first-ever hat-trick in Indian Premier League history in May 2008 playing for Chennai Super Kings against Kings XI Punjab?',
            options: ['Muttiah Muralitharan', 'Lakshmipathy Balaji', 'Makhaya Ntini', 'Albie Morkel'],
            answer: 1,
            explanation: 'Lakshmipathy Balaji took the wickets of Irfan Pathan, Piyush Chawla, and VRV Singh in the final over at Chepauk on May 10, 2008.'
        },
        {
            id: 'cricket_hard_135',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the first batter in IPL history to be run out at the non-striker\'s end by Ravichandran Ashwin in Jaipur in March 2019?',
            options: ['Sanju Samson', 'Jos Buttler', 'Steve Smith', 'Ben Stokes'],
            answer: 1,
            explanation: 'Ravichandran Ashwin ran out Rajasthan Royals opener Jos Buttler as he was backing up too far at the Sawai Mansingh Stadium, sparking worldwide debate.'
        },
        {
            id: 'cricket_hard_136',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which team did Kolkata Knight Riders defeat in the 2014 IPL final in Bengaluru to claim their second title?',
            options: ['Chennai Super Kings', 'Kings XI Punjab', 'Mumbai Indians', 'Royal Challengers Bangalore'],
            answer: 1,
            explanation: 'KKR chased down 200 to beat Kings XI Punjab by 3 wickets at the M. Chinnaswamy Stadium on June 1, 2014.'
        },
        {
            id: 'cricket_hard_137',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who scored an outstanding 115 not out off 55 balls for Kings XI Punjab in the 2014 IPL final, ending on the losing side?',
            options: ['Manan Vohra', 'Glenn Maxwell', 'David Miller', 'Wriddhiman Saha'],
            answer: 3,
            explanation: 'Wriddhiman Saha became the first player to score a century in an IPL final, striking 10 fours and 8 sixes in Bengaluru.'
        },
        {
            id: 'cricket_hard_138',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the 2014 IPL final after playing a match-winning knock of 94 off 50 balls for KKR?',
            options: ['Robin Uthappa', 'Gautam Gambhir', 'Manish Pandey', 'Yusuf Pathan'],
            answer: 2,
            explanation: 'Manish Pandey paced KKR\'s record chase of 200 with 94 runs featuring 7 fours and 6 sixes, earning the Player of the Final award.'
        },
        {
            id: 'cricket_hard_139',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who hit the title-winning boundary for KKR off Parvinder Awana in the final over of the 2014 IPL final?',
            options: ['Suryakumar Yadav', 'Piyush Chawla', 'Sunil Narine', 'Morne Morkel'],
            answer: 1,
            explanation: 'Leg-spinner Piyush Chawla pulled Awana over backward point for four on the third ball of the 20th over to seal KKR\'s victory with 3 balls to spare.'
        },
        {
            id: 'cricket_hard_140',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which franchise won the 2016 Indian Premier League title under the captaincy of Australian opener David Warner?',
            options: ['Royal Challengers Bangalore', 'Sunrisers Hyderabad', 'Gujarat Lions', 'Kolkata Knight Riders'],
            answer: 1,
            explanation: 'Sunrisers Hyderabad defeated Virat Kohli\'s Royal Challengers Bangalore by 8 runs in the final at the M. Chinnaswamy Stadium in Bengaluru.'
        },
        {
            id: 'cricket_hard_141',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the 2016 IPL final after smashing 39* off 15 balls and taking 2 for 35 for Sunrisers Hyderabad?',
            options: ['David Warner', 'Bhuvneshwar Kumar', 'Ben Cutting', 'Yuvraj Singh'],
            answer: 2,
            explanation: 'Australian all-rounder Ben Cutting hit three huge sixes in the 20th over off Shane Watson and then dismissed Chris Gayle and KL Rahul to win the award.'
        },
        {
            id: 'cricket_hard_142',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'How many runs did Virat Kohli score in the 2016 Indian Premier League season, setting the all-time world record for any T20 tournament?',
            options: ['848 runs', '890 runs', '973 runs', '1,012 runs'],
            answer: 2,
            explanation: 'Virat Kohli scored 973 runs in 16 innings at an average of 81.08 and strike rate of 152.03, leading RCB to the final.'
        },
        {
            id: 'cricket_hard_143',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'How many centuries did Virat Kohli score during his record-breaking 2016 Indian Premier League campaign?',
            options: ['3 centuries', '4 centuries', '5 centuries', '6 centuries'],
            answer: 1,
            explanation: 'Kohli scored four centuries in IPL 2016 (against Gujarat Lions twice, Rising Pune Supergiants, and Kings XI Punjab), an unprecedented individual achievement.'
        },
        {
            id: 'cricket_hard_144',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian seam bowler won back-to-back Purple Caps in the 2016 and 2017 IPL seasons playing for Sunrisers Hyderabad?',
            options: ['Jasprit Bumrah', 'Bhuvneshwar Kumar', 'Ashish Nehra', 'Sandeep Sharma'],
            answer: 1,
            explanation: 'Bhuvneshwar Kumar claimed 23 wickets in 2016 and 26 wickets in 2017, becoming the first bowler in IPL history to win the Purple Cap in consecutive seasons.'
        },
        {
            id: 'cricket_hard_145',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In the low-scoring 2017 IPL final in Hyderabad, Mumbai Indians defended 129 to defeat Rising Pune Supergiant by what margin?',
            options: ['1 run', '2 runs', '4 runs', 'Super Over'],
            answer: 0,
            explanation: 'Mumbai Indians won an extraordinary thriller by 1 run, holding Rising Pune Supergiant to 128 for 6 to claim their third IPL championship.'
        },
        {
            id: 'cricket_hard_146',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Australian pacer defended 11 runs in the final over of the 2017 IPL final for Mumbai Indians, taking two wickets?',
            options: ['Mitchell McClenaghan', 'Lasith Malinga', 'Mitchell Johnson', 'Tim Southee'],
            answer: 2,
            explanation: 'Mitchell Johnson dismissed Manoj Tiwary and Steven Smith on consecutive balls and conceded only 9 runs to secure victory for Mumbai.'
        },
        {
            id: 'cricket_hard_147',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Australian all-rounder scored a blistering 117 not out off 57 balls for Chennai Super Kings in the 2018 IPL final against Sunrisers Hyderabad?',
            options: ['Michael Hussey', 'Shane Watson', 'Faf du Plessis', 'Ambati Rayudu'],
            answer: 1,
            explanation: 'Shane Watson overcame a slow start (0 off his first 10 balls) to smash 11 fours and 8 sixes at the Wankhede Stadium, chasing down 179 with ease.'
        },
        {
            id: 'cricket_hard_148',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the 2021 IPL final for Chennai Super Kings after scoring 86 off 59 balls against KKR in Dubai?',
            options: ['Ruturaj Gaikwad', 'Faf du Plessis', 'Moeen Ali', 'Shardul Thakur'],
            answer: 1,
            explanation: 'Faf du Plessis anchored CSK to 192/3 in his 100th IPL match for the franchise, earning Player of the Final as CSK won by 27 runs.'
        },
        {
            id: 'cricket_hard_149',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which CSK all-rounder hit a six and a four off Mohit Sharma\'s final two deliveries in Ahmedabad to win the 2023 IPL title?',
            options: ['MS Dhoni', 'Shivam Dube', 'Ravindra Jadeja', 'Ambati Rayudu'],
            answer: 2,
            explanation: 'Ravindra Jadeja needed 10 runs off 2 balls and smashed a straight six followed by a fine tickle to the fine-leg boundary to seal CSK\'s 5th title at 1:35 AM.'
        },
        {
            id: 'cricket_hard_150',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'In the rain-curtailed 2023 IPL final in Ahmedabad, what was Chennai Super Kings\' revised DLS target in 15 overs against Gujarat Titans?',
            options: ['162 runs', '171 runs', '180 runs', '185 runs'],
            answer: 1,
            explanation: 'After Gujarat Titans scored 214/4, heavy midnight rain interrupted play; the revised target was set at 171 runs in 15 overs, which CSK reached on the last ball.'
        },
        {
            id: 'cricket_hard_151',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Match in the 2023 IPL final after scoring 47 runs off 25 balls at the top of the order for CSK?',
            options: ['Sai Sudharsan', 'Ravindra Jadeja', 'Devon Conway', 'Ajinkya Rahane'],
            answer: 2,
            explanation: 'New Zealand opener Devon Conway provided the rapid platform with 47 runs alongside Ruturaj Gaikwad, winning Player of the Match in the final.'
        },
        {
            id: 'cricket_hard_152',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who holds the record for the highest individual score by a wicketkeeper-batter in IPL history (140* off 70 balls for LSG vs KKR in 2022)?',
            options: ['KL Rahul', 'Quinton de Kock', 'Rishabh Pant', 'Wriddhiman Saha'],
            answer: 1,
            explanation: 'Quinton de Kock smashed 10 fours and 10 sixes in Navi Mumbai, sharing an unbroken 210-run opening stand with KL Rahul without losing a wicket.'
        },
        {
            id: 'cricket_hard_153',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which franchise completed the highest successful run chase in Twenty20 cricket history by chasing 262 against KKR at Eden Gardens in April 2024?',
            options: ['Rajasthan Royals', 'Sunrisers Hyderabad', 'Punjab Kings', 'Royal Challengers Bengaluru'],
            answer: 2,
            explanation: 'Punjab Kings chased down 262 with 8 balls to spare on April 26, 2024, finishing at 262/2 in 18.4 overs, hitting a world record 24 sixes in their innings.'
        },
        {
            id: 'cricket_hard_154',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who scored an unbeaten 108 off 48 balls for Punjab Kings to lead their historic chase of 262 against Kolkata Knight Riders at Eden Gardens in 2024?',
            options: ['Prabhsimran Singh', 'Jonny Bairstow', 'Shashank Singh', 'Rilee Rossouw'],
            answer: 1,
            explanation: 'Jonny Bairstow smashed 9 sixes and 8 fours, supported by Shashank Singh\'s 68* off 28 balls, to script the record run chase in T20 history.'
        },
        {
            id: 'cricket_hard_155',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which young New Zealand all-rounder won the ICC Men\'s Emerging Cricketer of the Year award for 2023 after scoring 578 runs in his debut World Cup?',
            options: ['Finn Allen', 'Glenn Phillips', 'Rachin Ravindra', 'Will Young'],
            answer: 2,
            explanation: 'Rachin Ravindra scored three centuries in the 2023 World Cup in India, breaking Sachin Tendulkar\'s record for most runs in a World Cup before turning 25.'
        },
        {
            id: 'cricket_hard_156',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'How many consecutive centuries did Kumar Sangakkara score in the 2015 ICC Cricket World Cup, an all-time record in ODI history?',
            options: ['3 centuries', '4 centuries', '5 centuries', '6 centuries'],
            answer: 1,
            explanation: 'Sangakkara scored hundreds against Bangladesh (105*), England (117*), Australia (104), and Scotland (124) in consecutive matches in the 2015 World Cup.'
        },
        {
            id: 'cricket_hard_157',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who scored the highest individual score in ICC Men\'s Cricket World Cup history (237 not out against the West Indies in Wellington in 2015)?',
            options: ['Chris Gayle', 'Glenn Maxwell', 'Martin Guptill', 'Rohit Sharma'],
            answer: 2,
            explanation: 'Martin Guptill blasted 237* off 163 balls with 24 fours and 11 sixes in the fourth quarter-final at Wellington Regional Stadium on March 21, 2015.'
        },
        {
            id: 'cricket_hard_158',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which New Zealand swing bowler took 7 wickets for 33 runs against England in Wellington during the 2015 World Cup?',
            options: ['Trent Boult', 'Tim Southee', 'Matt Henry', 'Corey Anderson'],
            answer: 1,
            explanation: 'Tim Southee produced an incredible spell of outswing bowling to bundle England out for 123 in 33.2 overs at Westpac Stadium, Wellington.'
        },
        {
            id: 'cricket_hard_159',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named Player of the Tournament in the 2015 ICC Men\'s Cricket World Cup after taking 22 wickets at an average of 10.18?',
            options: ['Trent Boult', 'Brendon McCullum', 'Mitchell Starc', 'Steve Smith'],
            answer: 2,
            explanation: 'Left-arm express bowler Mitchell Starc dismantled batting line-ups with his swing and yorkers, leading Australia to their fifth World Cup title.'
        },
        {
            id: 'cricket_hard_160',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which batter hit the fastest century in Indian Premier League history (off just 30 balls) for RCB against Pune Warriors India in Bengaluru in 2013?',
            options: ['AB de Villiers', 'Chris Gayle', 'Yusuf Pathan', 'David Miller'],
            answer: 1,
            explanation: 'Chris Gayle reached his century in 30 balls on his way to an unbeaten 175, smashing the record for the fastest hundred in professional cricket history.'
        },
        {
            id: 'cricket_hard_161',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which South African batter scored 101 not out off 38 balls for Kings XI Punjab against RCB in Mohali in May 2013, chasing down 190 from 64/4?',
            options: ['Faf du Plessis', 'David Miller', 'AB de Villiers', 'JP Duminy'],
            answer: 1,
            explanation: 'David \'Killer\' Miller reached his century in 38 balls with 8 fours and 7 sixes, pulling off an improbable victory with two overs to spare.'
        },
        {
            id: 'cricket_hard_162',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was the leading run-scorer in the 2015 ICC Cricket World Cup with 547 runs at an average of 68.37?',
            options: ['Kumar Sangakkara', 'Martin Guptill', 'AB de Villiers', 'Steve Smith'],
            answer: 1,
            explanation: 'Martin Guptill topped the tournament run charts with 547 runs, just ahead of Kumar Sangakkara (541 runs) and AB de Villiers (482 runs).'
        },
        {
            id: 'cricket_hard_163',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which South African bowler took a hat-trick across two overs in the 2015 World Cup quarter-final against Sri Lanka in Sydney?',
            options: ['Dale Steyn', 'Morne Morkel', 'JP Duminy', 'Imran Tahir'],
            answer: 2,
            explanation: 'Off-spinner JP Duminy dismissed Angelo Mathews on the final ball of an over, then removed Nuwan Kulasekara and Tharindu Kaushal with the first two balls of his next over.'
        },
        {
            id: 'cricket_hard_164',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who hit a dramatic six off Dale Steyn with one ball remaining in Auckland to send New Zealand into their first Men\'s World Cup final in 2015?',
            options: ['Brendon McCullum', 'Kane Williamson', 'Grant Elliott', 'Corey Anderson'],
            answer: 2,
            explanation: 'Grant Elliott smashed Dale Steyn over long-on for six when New Zealand needed 5 runs off 2 balls in a rain-curtailed semi-final at Eden Park.'
        },
        {
            id: 'cricket_hard_165',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Who was named the Player of the Match in the 2013 ICC Champions Trophy final between India and England at Edgbaston?',
            options: ['Shikhar Dhawan', 'Virat Kohli', 'Ravindra Jadeja', 'Ravichandran Ashwin'],
            answer: 2,
            explanation: 'Ravindra Jadeja scored an unbeaten 33 off 25 balls and took 2 for 24 in 4 overs to lead India to a 5-run victory in the 20-over rain-hit final.'
        },
        {
            id: 'cricket_hard_166',
            category: 'Sports',
            topic: 'Cricket',
            difficulty: 'hard',
            question: 'Which Indian spinner took the wicket of James Tredwell off the final ball of the 2013 ICC Champions Trophy final to seal India\'s trophy?',
            options: ['Ravindra Jadeja', 'Ravichandran Ashwin', 'Suresh Raina', 'Ishant Sharma'],
            answer: 1,
            explanation: 'Ravichandran Ashwin defended 6 runs off the 20th over at Edgbaston, conceding just a single to Tredwell as India claimed the 2013 Champions Trophy.'
        }
    ];

    const MATHEMATICS_QUESTIONS = [
        // ====================================================================
        // EASY QUESTIONS (17)
        // ====================================================================
        {
            id: 'math_easy_01',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the only even prime number in mathematics?',
            options: ['0', '2', '4', '6'],
            answer: 1,
            explanation: '2 is the smallest prime number and the only even prime, since any larger even integer is divisible by 2.'
        },
        {
            id: 'math_easy_02',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the sum of the interior angles of any Euclidean triangle?',
            options: ['90 degrees', '180 degrees', '270 degrees', '360 degrees'],
            answer: 1,
            explanation: 'In Euclidean geometry, the three interior angles of any planar triangle always sum to 180 degrees (or pi radians).'
        },
        {
            id: 'math_easy_03',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the principal square root of 144?',
            options: ['11', '12', '13', '14'],
            answer: 1,
            explanation: 'Since 12 multiplied by 12 equals 144, the principal non-negative square root of 144 is 12.'
        },
        {
            id: 'math_easy_04',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'If 3x + 7 = 22, what is the value of x?',
            options: ['3', '5', '7', '9'],
            answer: 1,
            explanation: 'Subtracting 7 from both sides gives 3x = 15, and dividing both sides by 3 yields x = 5.'
        },
        {
            id: 'math_easy_05',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the mathematical formula for the area of a circle with radius r?',
            options: ['2 * pi * r', 'pi * r^2', '4/3 * pi * r^3', '2 * pi * r^2'],
            answer: 1,
            explanation: 'The area bounded by a planar circle of radius r is given by A = pi * r^2, while 2 * pi * r gives its perimeter.'
        },
        {
            id: 'math_easy_06',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the value of sin(90°) in standard trigonometry?',
            options: ['0', '0.5', '1', 'Undefined'],
            answer: 2,
            explanation: 'On the trigonometric unit circle, the vertical coordinate at 90 degrees (pi/2 radians) reaches its peak value of 1.'
        },
        {
            id: 'math_easy_07',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the mathematical value of 5 factorial (5!)?',
            options: ['24', '60', '120', '720'],
            answer: 2,
            explanation: '5! represents the product of all positive integers up to 5: 5 * 4 * 3 * 2 * 1 = 120.'
        },
        {
            id: 'math_easy_08',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'When rolling a single fair six-sided die, what is the probability of rolling an even number?',
            options: ['1/6', '1/3', '1/2', '2/3'],
            answer: 2,
            explanation: 'Three of the six equally likely faces are even (2, 4, 6), resulting in a probability of 3/6 = 1/2 (50%).'
        },
        {
            id: 'math_easy_09',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is any non-zero real number raised to the power of 0 (x^0)?',
            options: ['0', '1', 'x', 'Undefined'],
            answer: 1,
            explanation: 'By the laws of exponents, x^0 = x^(n - n) = x^n / x^n = 1 for any non-zero real number x.'
        },
        {
            id: 'math_easy_10',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'How many total sides does a regular octagon possess?',
            options: ['6', '7', '8', '10'],
            answer: 2,
            explanation: 'An octagon is defined in planar geometry as a two-dimensional polygon having exactly 8 edges and 8 vertices.'
        },
        {
            id: 'math_easy_11',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the arithmetic mean of the four numbers: 10, 20, 30, and 40?',
            options: ['20', '25', '30', '35'],
            answer: 1,
            explanation: 'The sum of the values is 10 + 20 + 30 + 40 = 100. Dividing by the sample size of 4 gives an average of 25.'
        },
        {
            id: 'math_easy_12',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'In a right-angled triangle, what is the name of the side situated opposite the 90-degree right angle?',
            options: ['Adjacent', 'Opposite', 'Hypotenuse', 'Altitude'],
            answer: 2,
            explanation: 'The hypotenuse is the side opposite the 90-degree right angle and is strictly the longest side of a right triangle.'
        },
        {
            id: 'math_easy_13',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the derivative of any constant value c with respect to x (d/dx(c))?',
            options: ['0', '1', 'c', 'x'],
            answer: 0,
            explanation: 'The derivative quantifies rate of change; because a constant value never varies with x, its derivative is identically 0.'
        },
        {
            id: 'math_easy_14',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the fundamental Pythagorean trigonometric identity relating sin(theta) and cos(theta)?',
            options: ['sin^2(theta) - cos^2(theta) = 1', 'sin^2(theta) + cos^2(theta) = 1', 'sin(theta) + cos(theta) = 1', 'tan^2(theta) + 1 = cos^2(theta)'],
            answer: 1,
            explanation: 'From the unit circle equation x^2 + y^2 = 1, substituting x = cos(theta) and y = sin(theta) establishes sin^2(theta) + cos^2(theta) = 1.'
        },
        {
            id: 'math_easy_15',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What are the two real roots of the quadratic equation x^2 - 9 = 0?',
            options: ['3 only', '-3 only', '3 and -3', '0 and 9'],
            answer: 2,
            explanation: 'Factoring as a difference of two squares yields (x - 3)(x + 3) = 0, giving roots x = 3 and x = -3 (or ±3).'
        },
        {
            id: 'math_easy_16',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'What is the determinant of a 2x2 identity matrix [[1, 0], [0, 1]]?',
            options: ['0', '1', '2', '-1'],
            answer: 1,
            explanation: 'For a 2x2 matrix [[a, b], [c, d]], the determinant is ad - bc = (1)(1) - (0)(0) = 1.'
        },
        {
            id: 'math_easy_17',
            category: 'Mathematics',
            difficulty: 'easy',
            question: 'Which term describes a mathematical proposition that has been rigorously proven from axioms and previously accepted truths?',
            options: ['Hypothesis', 'Conjecture', 'Theorem', 'Postulate'],
            answer: 2,
            explanation: 'A theorem is a logical statement in mathematics that has been established as true by formal mathematical proof.'
        },

        // ====================================================================
        // MEDIUM QUESTIONS (17)
        // ====================================================================
        {
            id: 'math_med_01',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the derivative of the polynomial function f(x) = x^3 with respect to x?',
            options: ['3x', '3x^2', 'x^4 / 4', '2x^3'],
            answer: 1,
            explanation: 'Applying the calculus power rule d/dx(x^n) = n * x^(n - 1) gives d/dx(x^3) = 3 * x^(3 - 1) = 3x^2.'
        },
        {
            id: 'math_med_02',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the determinant of the 2x2 matrix [[4, 2], [3, 5]]?',
            options: ['14', '20', '26', '6'],
            answer: 0,
            explanation: 'The determinant of a 2x2 matrix [[a, b], [c, d]] is ad - bc = (4 * 5) - (2 * 3) = 20 - 6 = 14.'
        },
        {
            id: 'math_med_03',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the indefinite integral of f(x) = 2x with respect to x (integral of 2x dx)?',
            options: ['2 + C', 'x^2 + C', '2x^2 + C', 'x + C'],
            answer: 1,
            explanation: 'Integrating 2x dx yields 2 * (x^2 / 2) + C = x^2 + C, where C represents the arbitrary constant of integration.'
        },
        {
            id: 'math_med_04',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the numerical discriminant (b^2 - 4ac) of the quadratic equation 2x^2 - 4x + 2 = 0?',
            options: ['-8', '0', '16', '32'],
            answer: 1,
            explanation: 'With a = 2, b = -4, and c = 2, the discriminant is (-4)^2 - 4(2)(2) = 16 - 16 = 0, indicating exactly one repeated real root.'
        },
        {
            id: 'math_med_05',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the exact value of tan(45°) in trigonometry?',
            options: ['0', '0.5', '1', 'sqrt(3)'],
            answer: 2,
            explanation: 'At an angle of 45 degrees (pi/4 radians), sin(45°) equals cos(45°) = 1/sqrt(2), so tan(45°) = sin/cos = 1.'
        },
        {
            id: 'math_med_06',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'In how many distinct permutations can 4 different books be arranged side by side on a shelf?',
            options: ['12', '16', '24', '48'],
            answer: 2,
            explanation: 'The number of distinct linear permutations of 4 items is 4! = 4 * 3 * 2 * 1 = 24.'
        },
        {
            id: 'math_med_07',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the hexadecimal (base 16) representation of the decimal number 255?',
            options: ['EF', 'FE', 'FF', '100'],
            answer: 2,
            explanation: 'In base 16, 255 = (15 * 16^1) + (15 * 16^0) = 15 * 16 + 15 = FF, where the digit F denotes 15.'
        },
        {
            id: 'math_med_08',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the derivative of sin(x) with respect to x in standard differential calculus?',
            options: ['-cos(x)', 'cos(x)', '-sin(x)', 'sec^2(x)'],
            answer: 1,
            explanation: 'By standard differentiation rules derived from the definition of the derivative, d/dx(sin x) = cos x.'
        },
        {
            id: 'math_med_09',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What structural condition must be met for the matrix product A * B to be mathematically defined?',
            options: ['A and B must have the same number of rows', 'The number of columns in A must equal the number of rows in B', 'Both matrices must be square of identical size', 'The determinant of both matrices must be non-zero'],
            answer: 1,
            explanation: 'Matrix multiplication is valid if and only if the number of columns in the left matrix A equals the number of rows in the right matrix B.'
        },
        {
            id: 'math_med_10',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the formula for calculating the volume of a sphere of radius r?',
            options: ['pi * r^2', '2 * pi * r^3', '4/3 * pi * r^3', '4 * pi * r^2'],
            answer: 2,
            explanation: 'Integrating circular cross-sections gives the volume of a sphere as V = (4/3) * pi * r^3.'
        },
        {
            id: 'math_med_11',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the numerical value of the common logarithm log10(1000)?',
            options: ['2', '3', '10', '100'],
            answer: 1,
            explanation: 'The common logarithm determines the exponent needed on base 10 to yield the input; since 10^3 = 1000, log10(1000) = 3.'
        },
        {
            id: 'math_med_12',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the first derivative of the composite exponential function e^(2x) with respect to x?',
            options: ['e^(2x)', '2 * e^(2x)', 'e^x', '2x * e^(2x)'],
            answer: 1,
            explanation: 'By the chain rule d/dx(e^u) = e^u * (du/dx), differentiating e^(2x) gives e^(2x) * 2 = 2 * e^(2x).'
        },
        {
            id: 'math_med_13',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the statistical median of the ordered sample data set: 3, 7, 8, 12, 14, 19, 21?',
            options: ['8', '12', '14', '12.5'],
            answer: 1,
            explanation: 'For an odd count of 7 ordered observations, the median is the 4th element, which is exactly 12.'
        },
        {
            id: 'math_med_14',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the value of cos(0) in trigonometry?',
            options: ['-1', '0', '1', 'pi'],
            answer: 2,
            explanation: 'At an angle of 0 radians on the unit circle, the horizontal coordinate is at its positive maximum: cos(0) = 1.'
        },
        {
            id: 'math_med_15',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'In linear algebra, what is the trace of an n x n square matrix?',
            options: ['The product of all its entries', 'The sum of the elements on its main diagonal', 'Its determinant divided by its rank', 'The difference between row sums and column sums'],
            answer: 1,
            explanation: 'The trace tr(A) of a square matrix is formally defined as the sum of its diagonal elements: tr(A) = a_11 + a_22 + ... + a_nn.'
        },
        {
            id: 'math_med_16',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'If the sum of the first n terms of a sequence is given by S_n = n^2, what is the first term a_1?',
            options: ['0', '1', '2', '4'],
            answer: 1,
            explanation: 'For n = 1, S_1 = a_1 = 1^2 = 1. (This formula represents the sum of consecutive odd integers: 1 + 3 + 5 + ...).'
        },
        {
            id: 'math_med_17',
            category: 'Mathematics',
            difficulty: 'medium',
            question: 'What is the smallest prime number that is strictly greater than 31?',
            options: ['33', '35', '37', '39'],
            answer: 2,
            explanation: '33 is divisible by 3, 35 is divisible by 5, and 37 has no divisors other than 1 and 37, making 37 the next prime.'
        },

        // ====================================================================
        // HARD QUESTIONS (16)
        // ====================================================================
        {
            id: 'math_hard_01',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'What is the fundamental calculus limit of (sin x) / x as x approaches 0?',
            options: ['0', '1', 'Infinity', 'Undefined'],
            answer: 1,
            explanation: 'By L\'Hopital\'s rule or Taylor expansion, lim(x->0) (sin x)/x = lim(x->0) (cos x)/1 = cos(0)/1 = 1.'
        },
        {
            id: 'math_hard_02',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'What are the characteristic eigenvalues of the 2x2 diagonal matrix [[2, 0], [0, 5]]?',
            options: ['0 and 7', '2 and 5', '10 and 1', '3 and 7'],
            answer: 1,
            explanation: 'The characteristic polynomial of a diagonal matrix is det(A - lambda*I) = (2 - lambda)(5 - lambda) = 0, giving eigenvalues 2 and 5.'
        },
        {
            id: 'math_hard_03',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'In engineering mathematics, what is the Laplace transform L{1} of the unit step function f(t) = 1 for t >= 0?',
            options: ['1', '1/s', '1/s^2', 's'],
            answer: 1,
            explanation: 'The Laplace transform integral is L{1} = integral from 0 to infinity of e^(-st) dt = [-e^(-st)/s] from 0 to infinity = 1/s for s > 0.'
        },
        {
            id: 'math_hard_04',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'What is the value of the improper definite integral of e^(-x) evaluated from x = 0 to infinity?',
            options: ['0', '1', 'e', 'Infinity'],
            answer: 1,
            explanation: 'The antiderivative is -e^(-x). Evaluating from 0 to infinity gives lim(b->inf) [-e^(-b) - (-e^0)] = 0 - (-1) = 1.'
        },
        {
            id: 'math_hard_05',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'According to Euler\'s formula e^(i*theta) = cos(theta) + i*sin(theta), what is the value of e^(i * pi)?',
            options: ['1', '-1', 'i', '-i'],
            answer: 1,
            explanation: 'e^(i * pi) = cos(pi) + i*sin(pi) = -1 + 0 = -1, which leads directly to Euler\'s famous identity e^(i*pi) + 1 = 0.'
        },
        {
            id: 'math_hard_06',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'If matrix A is an invertible square matrix with determinant det(A) = 4, what is the determinant of its inverse matrix A^(-1)?',
            options: ['-4', '0.25 (1/4)', '1', '16'],
            answer: 1,
            explanation: 'Because A * A^(-1) = I and det(A * B) = det(A) * det(B), det(A) * det(A^(-1)) = det(I) = 1, so det(A^(-1)) = 1/4 = 0.25.'
        },
        {
            id: 'math_hard_07',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'In vector calculus, for any twice continuously differentiable scalar field phi, what is the curl of its gradient: curl(grad phi)?',
            options: ['phi', 'grad(div phi)', '0 (zero vector)', 'Laplacian of phi'],
            answer: 2,
            explanation: 'By the equality of mixed partial derivatives, the curl of the gradient of any smooth scalar field is identically the zero vector (del x del phi = 0).'
        },
        {
            id: 'math_hard_08',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'What is the statistical variance of a continuous standard normal probability distribution N(0, 1)?',
            options: ['0', '0.5', '1', '2'],
            answer: 2,
            explanation: 'A standard normal distribution has mean mu = 0 and standard deviation sigma = 1; its variance sigma^2 is 1^2 = 1.'
        },
        {
            id: 'math_hard_09',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'What is the second derivative of the natural logarithm function f(x) = ln(x) for x > 0?',
            options: ['1/x', '-1/x^2', '1/x^2', '-1/x'],
            answer: 1,
            explanation: 'The first derivative is f\'(x) = 1/x = x^(-1). Differentiating again gives f\'\'(x) = -1 * x^(-2) = -1/x^2.'
        },
        {
            id: 'math_hard_10',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'What is the sum of the infinite convergent geometric series: 1 + 1/2 + 1/4 + 1/8 + ...?',
            options: ['1.5', '2', '2.5', 'Diverges to infinity'],
            answer: 1,
            explanation: 'For |r| < 1, the sum is S = a / (1 - r). With first term a = 1 and common ratio r = 0.5, S = 1 / (1 - 0.5) = 1 / 0.5 = 2.'
        },
        {
            id: 'math_hard_11',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'What is the general analytical solution to the first-order differential equation dy/dx = ky, where k is a constant?',
            options: ['y = kx + C', 'y = C * e^(kx)', 'y = C * ln(kx)', 'y = k * x^2 + C'],
            answer: 1,
            explanation: 'Separating variables gives dy/y = k dx. Integrating both sides yields ln|y| = kx + C1, which exponentiates to y = C * e^(kx).'
        },
        {
            id: 'math_hard_12',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'What is the rank of a 3x3 square matrix whose determinant is strictly non-zero?',
            options: ['0', '1', '2', '3'],
            answer: 3,
            explanation: 'A square matrix has full rank if and only if its determinant is non-zero; an invertible 3x3 matrix has rank equal to its dimension, which is 3.'
        },
        {
            id: 'math_hard_13',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'Applying integration by parts (integral of u dv = uv - integral of v du), what is the indefinite integral of ln(x) dx?',
            options: ['1/x + C', 'x * ln(x) - x + C', 'x * ln(x) + C', '(ln x)^2 / 2 + C'],
            answer: 1,
            explanation: 'Setting u = ln(x) and dv = dx gives du = (1/x)dx and v = x. Then integral of ln(x) dx = x*ln(x) - integral of (x * 1/x) dx = x*ln(x) - x + C.'
        },
        {
            id: 'math_hard_14',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'According to De Moivre\'s Theorem in complex numbers, what does (cos theta + i * sin theta)^n simplify to for any integer n?',
            options: ['cos(n * theta) + i * sin(n * theta)', 'cos^n(theta) + i * sin^n(theta)', 'n * cos(theta) + i * n * sin(theta)', 'cos(theta / n) + i * sin(theta / n)'],
            answer: 0,
            explanation: 'De Moivre\'s theorem states that raising the complex exponential e^(i*theta) to power n yields e^(i*n*theta) = cos(n*theta) + i*sin(n*theta).'
        },
        {
            id: 'math_hard_15',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'In probability theory, what is the statistical variance of a Poisson distribution with mean rate parameter lambda?',
            options: ['sqrt(lambda)', 'lambda', 'lambda^2', '1/lambda'],
            answer: 1,
            explanation: 'A unique mathematical characteristic of the Poisson distribution is that its variance is identical to its expected value: Var(X) = E[X] = lambda.'
        },
        {
            id: 'math_hard_16',
            category: 'Mathematics',
            difficulty: 'hard',
            question: 'In engineering mathematics and mathematical analysis, what is the special exact value of the Gamma function at 1/2: Gamma(1/2)?',
            options: ['1', 'pi', 'sqrt(pi)', 'pi / 2'],
            answer: 2,
            explanation: 'Using the substitution u = sqrt(t), Gamma(1/2) transforms into the Gaussian probability integral, yielding exactly sqrt(pi).'
        }
    ];

    /**
     * Master Question Bank
     * Structured as an extensible array that can be expanded with additional categories:
     * Science, Technology, Computer Programming, Sports, Mathematics.
     */
    const QUIZ_QUESTIONS = [
        ...GENERAL_KNOWLEDGE_QUESTIONS,
        ...SCIENCE_QUESTIONS,
        ...TECHNOLOGY_QUESTIONS,
        ...COMPUTER_PROGRAMMING_QUESTIONS,
        ...SPORTS_QUESTIONS,
        ...MATHEMATICS_QUESTIONS
    ];

    /**
     * Validates the integrity of a question bank array.
     * 
     * @param {Array} [questions=QUIZ_QUESTIONS] - The array of questions to validate.
     * @returns {Object} Result object with isValid, errors, total, and counts by difficulty and category.
     */
    function validateQuizData(questions) {
        const targetQuestions = Array.isArray(questions) ? questions : QUIZ_QUESTIONS;
        const errors = [];
        const seenIds = new Set();
        const counts = {
            total: targetQuestions.length,
            byCategory: {},
            byDifficulty: {
                easy: 0,
                medium: 0,
                hard: 0
            },
            byCategoryAndDifficulty: {}
        };

        const validDifficulties = ['easy', 'medium', 'hard'];

        if (!Array.isArray(targetQuestions) || targetQuestions.length === 0) {
            errors.push('Question bank is empty or not an array.');
            return { isValid: false, errors, total: 0, counts };
        }

        targetQuestions.forEach((q, idx) => {
            const loc = `Question at index ${idx} (id: ${q && q.id ? q.id : 'unknown'})`;

            if (!q || typeof q !== 'object') {
                errors.push(`${loc} is not an object.`);
                return;
            }

            // Check ID
            if (typeof q.id !== 'string' || !q.id.trim()) {
                errors.push(`${loc} has an invalid or missing "id".`);
            } else if (seenIds.has(q.id)) {
                errors.push(`${loc} has a duplicate ID: "${q.id}".`);
            } else {
                seenIds.add(q.id);
            }

            // Check Category
            if (typeof q.category !== 'string' || !q.category.trim()) {
                errors.push(`${loc} has an invalid or missing "category".`);
            } else {
                counts.byCategory[q.category] = (counts.byCategory[q.category] || 0) + 1;
            }

            // Check Difficulty
            if (typeof q.difficulty !== 'string' || !validDifficulties.includes(q.difficulty)) {
                errors.push(`${loc} has an invalid "difficulty" (expected easy, medium, or hard; got "${q.difficulty}").`);
            } else {
                counts.byDifficulty[q.difficulty] = (counts.byDifficulty[q.difficulty] || 0) + 1;
                
                if (q.category) {
                    const comboKey = `${q.category}__${q.difficulty}`;
                    counts.byCategoryAndDifficulty[comboKey] = (counts.byCategoryAndDifficulty[comboKey] || 0) + 1;
                }
            }

            // Check Question text
            if (typeof q.question !== 'string' || !q.question.trim()) {
                errors.push(`${loc} has an empty or invalid "question" text.`);
            }

            // Check Options
            if (!Array.isArray(q.options) || q.options.length !== 4) {
                errors.push(`${loc} must have exactly 4 answer options.`);
            } else {
                const uniqueOptions = new Set();
                q.options.forEach((opt, optIdx) => {
                    if (typeof opt !== 'string' || !opt.trim()) {
                        errors.push(`${loc} option at index ${optIdx} is empty or not a string.`);
                    } else {
                        uniqueOptions.add(opt.trim().toLowerCase());
                    }
                });
                if (uniqueOptions.size !== 4) {
                    errors.push(`${loc} contains duplicate answer options.`);
                }
            }

            // Check Answer Index
            if (typeof q.answer !== 'number' || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
                errors.push(`${loc} has an invalid "answer" index (${q.answer}). Must be an integer between 0 and 3.`);
            }

            // Check Explanation
            if (typeof q.explanation !== 'string' || !q.explanation.trim()) {
                errors.push(`${loc} has an empty or missing "explanation".`);
            }
        });

        const isValid = errors.length === 0;

        return {
            isValid,
            errors,
            total: targetQuestions.length,
            counts
        };
    }

    // Expose to window for global client-side access
    if (typeof window !== 'undefined') {
        window.QUIZ_QUESTIONS = QUIZ_QUESTIONS;
        window.validateQuizData = validateQuizData;
    }

    // CommonJS support for automated node / test runners if applicable
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            QUIZ_QUESTIONS,
            validateQuizData
        };
    }
})();
