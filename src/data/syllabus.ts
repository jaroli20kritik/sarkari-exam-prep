import type{Subject}from'../types'
export const SUBJ:Record<Subject,{en:string;hi:string;quota:number}>={
maths:{en:'Mathematics',hi:'गणित',quota:30},reasoning:{en:'Reasoning',hi:'तर्कशक्ति',quota:30},english:{en:'English',hi:'अंग्रेज़ी',quota:15},hindi:{en:'Hindi',hi:'हिंदी',quota:10},
rajgk:{en:'Rajasthan GK',hi:'राजस्थान GK',quota:25},indgk:{en:'Indian GK',hi:'भारत GK',quota:15},science:{en:'General Science',hi:'सामान्य विज्ञान',quota:15},computer:{en:'Computer Science',hi:'कंप्यूटर विज्ञान',quota:45},
current:{en:'Current Affairs',hi:'समसामयिकी',quota:10},teaching:{en:'Teaching Aptitude',hi:'शिक्षण अभिरुचि',quota:5}}
export const SUBJECTS=Object.keys(SUBJ)as Subject[]
/** "Chapter: topic, topic" per line. A * marks preparation topics added to the original brief. */
const raw:Record<Subject,string>={
maths:`Number System: Types of numbers, Prime and composite numbers, Divisibility rules, HCF and LCM, Remainders, Unit digit, BODMAS and simplification, Surds and indices, Fractions and decimals
Arithmetic: Percentage, Ratio and proportion, Average, Profit and loss, Discount, Simple interest, Compound interest, Partnership, Mixture and alligation, Problems on ages, Unitary method
Time and Work: Time and work, Pipes and cisterns, Work and wages, Efficiency, Combined work
Time, Speed and Distance: Basic speed and distance, Trains, Boats and streams, Races, Relative speed, Circular motion
Algebra: Algebraic identities, Linear equations, Quadratic equations, Polynomials, Surds, Inequalities, Graphs
Geometry: Lines and angles, Triangles, Similarity and congruence, Quadrilaterals, Circles, Polygons, Coordinate geometry
Mensuration: 2D perimeter and area, Cube, Cuboid, Cylinder, Cone, Sphere, Hemisphere, Surface area and volume
Trigonometry: Ratios, Standard angles, Identities, Heights and distances
Data Interpretation: Tables, Bar graphs, Pie charts, Line graphs, Caselet DI, Data sufficiency
Statistics and Advanced Mathematics: Mean, median and mode, Variance, Standard deviation, Probability, Permutations and combinations, Correlation, Regression, Sampling methods, Index numbers, Time series analysis`,
reasoning:`Series: Number series, Alphabet series
Analogy: Analogy, Number analogy
Classification: Classification
Missing numbers: Missing numbers
Coding-decoding: Letter coding, Number coding
Blood relations: Blood relations
Direction and distance: Direction and distance
Ranking: Ranking
Seating arrangements: Linear arrangement, Circular arrangement
Syllogism: Syllogism
Venn diagrams: Venn diagrams
Inequality: Inequality
Mathematical operations: Mathematical operations
Calendar: Calendar
Clock: Clock
Dice: Dice
Cubes: Cubes
Mirror images: Mirror images
Non-verbal reasoning: Mirror images, Water images, Paper folding, Paper cutting, Embedded figures, Counting figures
Logical reasoning: Statement and conclusion, Statement and assumption, Assertion and reason, Data sufficiency, Decision making, Critical thinking, Puzzles`,
english:`Grammar: Parts of speech, Nouns and pronouns, Verbs and adjectives, Adverbs, Tenses, Subject-verb agreement, Articles, Prepositions, Conjunctions
Voice and Narration: Active and passive voice, Direct and indirect speech
Sentence Skills: Error detection, Sentence improvement, Sentence rearrangement, Fill in the blanks, Para jumbles
Comprehension: Cloze test, Reading comprehension
Vocabulary: Synonyms, Antonyms, One-word substitution, Idioms and phrases, Spelling correction, General vocabulary`,
hindi:`वर्ण एवं व्याकरण: वर्णमाला, वर्ण-विचार, संज्ञा, सर्वनाम, विशेषण, क्रिया, काल, वाच्य, कारक, लिंग और वचन, विराम चिह्न
शब्द-रचना: संधि, समास, उपसर्ग और प्रत्यय
शब्द-भंडार: पर्यायवाची, विलोम, अनेकार्थी शब्द, अनेक शब्दों के लिए एक शब्द, तत्सम और तद्भव
वाक्य एवं शुद्धि: वाक्य शुद्धि, शब्द शुद्धि
मुहावरे: मुहावरे और लोकोक्तियाँ
साहित्य एवं गद्यांश: अपठित गद्यांश, रस, छंद और अलंकार`,
rajgk:`History: Ancient Rajasthan, Major dynasties, Maharana Pratap, Maharana Sanga, Battle of Haldighati, Revolt of 1857, Freedom movement, Prajamandal movements, Integration of Rajasthan
Geography: Physical divisions, Aravalli ranges, Desert region, Rivers and lakes, Climate, Soil, Minerals, Forests, Wildlife, National parks, Irrigation projects, Agriculture, Population, Industries
Art and Culture: Folk dances, Folk music, Musical instruments, Folk deities, Saints, Fairs and festivals, Forts and palaces, Temples, Paintings, Handicrafts, Jewellery, Traditional clothing, Dialects and literature
Administration and Economy: Rajasthan government, Panchayati Raj, State legislature, Administrative divisions, State budget, Economic survey, Government schemes, Tourism, Important institutions, State awards and appointments`,
indgk:`History: Ancient Indian history, Medieval history, Modern history, Freedom struggle
Polity: Indian Constitution, Preamble, Fundamental Rights, Fundamental Duties, Directive Principles, President, Vice President, Parliament, Prime Minister, Supreme Court, High Courts, Constitutional bodies, Election Commission, CAG, Finance Commission
Geography: Indian geography, Climate and monsoon, Agriculture
Economy: Indian economy, Banking, RBI, Budget, Taxation, Government schemes
General: International organisations, Important days, Awards`,
science:`Physics: Motion, Force, Work and energy, Heat, Light, Sound, Electricity, Magnetism
Chemistry: Atoms and molecules, Elements and compounds, Acids, bases and salts, Metals and non-metals, Chemical reactions
Biology: Cells, Tissues, Human body, Nutrition, Diseases, Genetics, Plants, Reproduction
Environment: Ecosystems, Biodiversity, Pollution, Climate change, Conservation`,
computer:`Computer Fundamentals: Computer generations, Computer architecture, CPU, ALU and CU, Input/output devices, Primary and secondary memory, RAM, ROM and cache, Number systems, Binary arithmetic, Boolean algebra, Logic gates, Data representation
Office Tools: MS Word*, MS Excel*, MS PowerPoint*
Programming: C, C++, Java, Python, C#, .NET fundamentals, Variables and data types, Operators, Loops, Conditions, Functions, Recursion, Arrays and strings, Pointers, Structures and unions, Exception handling, File handling, OOP, Inheritance, Polymorphism, Encapsulation, Abstraction
Data Structures and Algorithms: Arrays, Linked lists, Stacks, Queues, Trees, Binary search trees, Graphs, Hashing, Searching, Sorting, Recursion, Time complexity, Space complexity, Big O notation, Greedy algorithms, Dynamic programming basics
Operating Systems: OS architecture, Process and threads, Process scheduling, Deadlocks, Memory management, Virtual memory, Paging and segmentation, File systems, Linux and Windows, System calls
DBMS: Database fundamentals, ER diagrams, Relational model, Primary and foreign keys, Normalization, SQL, Joins, Subqueries, Views, Indexes, Transactions, ACID, Concurrency control, Deadlocks, Stored procedures, Triggers, RDBMS vs NoSQL
Computer Networks: OSI model, TCP/IP, IP addressing, IPv4 and IPv6, Subnetting, DNS, DHCP, HTTP and HTTPS, FTP, SMTP, TCP and UDP, Routers and switches, LAN, MAN and WAN, Network topologies, Wireless networks
Cybersecurity: Malware, Viruses, Worms, Trojan horses, Phishing, Ransomware, Firewalls, Encryption, Authentication, Digital signatures, Hashing, SSL/TLS, Network security, Backup and recovery, Ethical hacking fundamentals
Software Engineering: SDLC, Waterfall, Agile, Requirement analysis, UML, Testing, Unit testing, Integration testing, Black-box and white-box testing, Software maintenance, Version control, CI/CD fundamentals, System analysis and design*
Web Technologies: HTML, CSS, JavaScript, XML, JSON, HTTP, Web browsers, Web servers, Client-server architecture, REST APIs, E-commerce, Website hosting
Advanced (Senior Instructor): Digital electronics, Advanced computer architecture, Communication systems*, Compiler design, Theory of computation, Automata, Distributed systems, Cloud computing, Artificial Intelligence, Machine Learning, Data science, IoT, Blockchain, Big Data`,
teaching:`Teaching: Teaching and learning processes, Teaching methods, Lesson planning, Classroom management, Communication skills, Teaching aids, ICT in education
Learning: Educational psychology, Learning theories, Student motivation
Assessment: Assessment and evaluation
Inclusion: Inclusive education`,
current:`Rajasthan: Rajasthan current affairs, Economy and banking, Government initiatives, Awards
National: National current affairs, Government schemes, Defence, Sports, Awards, Appointments, Reports and indexes
International: International current affairs, Summits, Science and technology, Awards`}
// topic names that contain commas
const keep=['Mean, median and mode','CPU, ALU and CU','RAM, ROM and cache','LAN, MAN and WAN','Acids, bases and salts','रस, छंद और अलंकार']
export interface Topic{s:Subject;ch:string;t:string;extra:boolean}
export const SYL:Topic[]=SUBJECTS.flatMap(s=>raw[s].split('\n').flatMap(l=>{const k=l.indexOf(': ');const ch=l.slice(0,k);let b=l.slice(k+2);keep.forEach((x,i)=>b=b.replace(x,`@${i}`));return b.split(', ').map(t=>{t=t.replace(/^@(\d)$/,(_,i)=>keep[+i]);return{s,ch,t:t.replace('*',''),extra:t.endsWith('*')}})}))
export const chapters=(s:Subject)=>[...new Set(SYL.filter(x=>x.s===s).map(x=>x.ch))]
