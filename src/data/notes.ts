export type Note={h:string;p:string[]}
export const FORMULAS:[string,string,string][]=[
['Number System','Do numbers','a × b = HCF × LCM (sirf do numbers)'],['Number System','Divisibility','3 aur 9: digits ka jod · 4: last 2 digits · 8: last 3 digits · 11: alternate digits ka fark 0 ya 11 ka multiple'],['Number System','Indices','aᵐ × aⁿ = aᵐ⁺ⁿ · aᵐ ÷ aⁿ = aᵐ⁻ⁿ · a⁰ = 1 (a ≠ 0)'],['Number System','Pehle n numbers','Sum = n(n+1)/2 · squares = n(n+1)(2n+1)/6 · cubes = [n(n+1)/2]²'],
['Arithmetic','Successive change','a + b + ab/100 (kami ho to minus sign)'],['Arithmetic','Profit %','(SP − CP)/CP × 100'],['Arithmetic','Discount %','(MP − SP)/MP × 100'],['Arithmetic','SI','PRT/100'],['Arithmetic','CI amount','P(1 + R/100)ⁿ'],['Arithmetic','CI − SI, 2 saal','P(R/100)²'],['Arithmetic','CI − SI, 3 saal','P(R/100)²(3 + R/100)'],['Arithmetic','Alligation','(D − M) : (M − C)'],
['Time and Work','Do log saath','ab/(a + b)'],['Time and Work','Man-days','M₁D₁H₁/W₁ = M₂D₂H₂/W₂'],
['Speed and Distance','Badalna','km/h × 5/18 = m/s'],['Speed and Distance','Average speed (same doori)','2ab/(a + b)'],['Speed and Distance','Train + platform','(L + P)/speed'],['Speed and Distance','Relative speed','Aamne-saamne: jodo · same direction: ghatao'],['Speed and Distance','Boat','(D + U)/2 · Stream (D − U)/2'],
['Algebra','Identities','(a+b)² = a² + 2ab + b² · a² − b² = (a+b)(a−b)'],['Algebra','Cubes','a³ + b³ = (a+b)(a² − ab + b²)'],['Algebra','x + 1/x = k','x² + 1/x² = k² − 2 · x³ + 1/x³ = k³ − 3k'],['Algebra','Quadratic roots','Sum = −b/a · product = c/a'],
['Geometry','Polygon','Interior sum = (n − 2) × 180° · exterior = 360°/n · diagonals = n(n − 3)/2'],['Geometry','Triplets','3-4-5 · 5-12-13 · 7-24-25 · 8-15-17 · 9-40-41'],['Geometry','Distance','√[(x₂−x₁)² + (y₂−y₁)²]'],
['Mensuration','Circle','Area πr² · circumference 2πr'],['Mensuration','Cube / cuboid','a³, 6a² · lbh, 2(lb + bh + hl)'],['Mensuration','Cylinder','V = πr²h · CSA = 2πrh'],['Mensuration','Cone','V = πr²h/3 · CSA = πrl'],['Mensuration','Sphere / hemisphere','4πr³/3, 4πr² · 2πr³/3, TSA 3πr²'],
['Trigonometry','Identities','sin² + cos² = 1 · 1 + tan² = sec² · 1 + cot² = cosec²'],['Trigonometry','Values','sin 0, 30, 45, 60, 90 = 0, 1/2, 1/√2, √3/2, 1'],
['Statistics','Relation','Mode ≈ 3 Median − 2 Mean (moderately skewed data)'],['Statistics','Variance','Σ(x − mean)²/n · SD = √variance'],['Statistics','Counting','ⁿPᵣ = n!/(n−r)! · ⁿCᵣ = n!/[r!(n−r)!]']]
export const MATHS_TRICKS:Note[]=[
{h:'Fraction ↔ percentage',p:['1/2 = 50 · 1/3 = 33.33 · 1/4 = 25 · 1/5 = 20 · 1/6 = 16.67 · 1/7 = 14.28 · 1/8 = 12.5 · 1/9 = 11.11 · 1/11 = 9.09 · 1/12 = 8.33','Example: 720 ka 37.5% = 720 × 3/8 = 270.']},
{h:'x% of y = y% of x',p:['48 ka 25% mushkil lage to 25 ka 48% mat karo; ulta 48 ka 1/4 = 12.','Hamesha valid hai. Aasaan wala side chuno.']},
{h:'11 se multiply',p:['Do digit: digits ke beech unka jod likho. 63 × 11 = 6(9)3 = 693.','Jod 10 ya zyada ho to carry lo: 78 × 11 = 7(15)8 = 858.']},
{h:'5 par khatam hone wale number ka square',p:['75²: 7 × 8 = 56, phir 25 lagao = 5625.','Sirf unit digit 5 par valid.']},
{h:'100 ke paas wale numbers (Vedic)',p:['97 × 94: kami 3 aur 6. Left = 97 − 6 = 91, right = 3 × 6 = 18. Answer 9118.','Right part do digit ka rakho: 98 × 97 = 95|06 = 9506.']},
{h:'50 ke paas squares',p:['(50 ± d)²: (25 ± d) aur phir d² do digit mein. 47² = 22|09 = 2209. 53² = 28|09 = 2809.','d² 100 se bada ho to carry karo.']},
{h:'Perfect cube root (6 digits tak)',p:['Last digit se unit: 1→1, 2→8, 3→7, 4→4, 5→5, 6→6, 7→3, 8→2, 9→9, 0→0.','∛17576: last 6 → 6. 17 se chhota cube 8 = 2³ → 2. Answer 26. Sirf perfect cube par valid.']},
{h:'Time and work: LCM method',p:['Kaam = dino ka LCM. Har vyakti ki roz ki units nikaalo aur jodo.','A 12, B 18 din: LCM 36, units 3 + 2 = 5, time 36/5 = 7.2 din.']},
{h:'Ratio jodna',p:['A:B = 2:3, B:C = 4:5. B ko barabar karo: 8:12:15.']},
{h:'Train ki speed',p:['18 km/h = 5 m/s, 36 = 10, 54 = 15, 72 = 20, 90 = 25, 108 = 30. Bas yaad rakho.']},
{h:'Options se elimination',p:['Unit digit check: 47 × 63 ka last digit 1 hi hoga.','Digit sum (9 se remainder): answer ka digit sum match na kare to option galat. Match kare to pakka sahi nahi, sirf sambhav.']}]
export const REASON_TRICKS:Note[]=[
{h:'Alphabet positions',p:['EJOTY = 5, 10, 15, 20, 25. Ulta letter = 27 − position: D (4) ↔ W (23).']},
{h:'Series',p:['Order: pehle difference, phir difference ka difference, phir ×2/×3 ± k, phir squares/cubes, phir ek chhod kar ek term.','2 minute mein pattern na mile to mark for review karo.']},
{h:'Calendar odd days',p:['Normal saal 1 odd day, leap saal 2. 100 saal = 5, 200 = 3, 300 = 1, 400 = 0.','Ek hi saal mein: January = October (normal saal), April = July, September = December ka same start day.']},
{h:'Clock',p:['Angle = |30H − 5.5M|. 12 ghante mein sui 11 baar milti hain, 22 baar 90° banati hain.']},
{h:'Syllogism',p:['All + All = All · All + No = No · Some + All = Some · Some + No = Some not.','Some + Some se koi pakka conclusion nahi nikalta.']},
{h:'Blood relations',p:['+ male, − female likho, generation ke liye upar-neeche line.','Naam se gender mat maano; statement mein likha ho tabhi.']},
{h:'Direction',p:['Notebook ka upar = North. Right = clockwise.','Subah suraj East mein: chhaya West ki taraf. Shaam ko ulta.']},
{h:'Dice',p:['Do views mein ek face common ho aur same jagah ho to us se judi chaar faces hatao.','Standard dice: opposite ka jod 7. Question mein "standard" likha hona chahiye.']},
{h:'Cube painting',p:['3 face: 8 · 2 face: 12(n−2) · 1 face: 6(n−2)² · 0 face: (n−2)³.']},
{h:'Seating',p:['Pehle fixed clue, phir "immediate" wale, "not" wale sabse aakhir mein.','Centre facing: left = clockwise.']},
{h:'Statement questions',p:['Sirf diye hue statement par chalo. "Only, always, never" wale options par shak karo.']}]
export const CS_NOTES:Note[]=[
{h:'Memory hierarchy',p:['Registers → cache → RAM → SSD → HDD. Neeche jaate hi speed kam, size zyada.','SRAM: flip-flop, cache. DRAM: capacitor, refresh chahiye, main memory.','ROM types: PROM, EPROM (UV light), EEPROM (bijli se erase).']},
{h:'Number systems',p:['3 bits = 1 octal digit, 4 bits = 1 hex digit.',"n bits ka 2's complement range: −2ⁿ⁻¹ se 2ⁿ⁻¹ − 1. 8 bits: −128 se 127."]},
{h:'C ke zaroori points',p:['Array ka naam aksar pehle element ka address deta hai. String \'\\0\' par khatam hoti hai.','sizeof(char) = 1 hamesha. int ka size compiler par depend karta hai.','struct mein har member ki alag jagah, union mein sab ek hi jagah share karte hain.']},
{h:'OOP ke 4 pillar',p:['Encapsulation: data + methods ek saath. Abstraction: sirf zaroori dikhana.','Inheritance: parent ke gun. Polymorphism: ek naam, kai roop (overloading = compile time, overriding = run time).']},
{h:'Sorting complexity',p:['Bubble, insertion, selection: average O(n²). Merge, heap: O(n log n) worst mein bhi.','Quick: average O(n log n), worst O(n²). Stable: bubble, insertion, merge.']},
{h:'Operating systems',p:['Process ki apni memory hoti hai; threads ek process ki memory share karte hain.','Paging: fixed size, internal fragmentation. Segmentation: variable size, external fragmentation.','Deadlock ki 4 shartein: mutual exclusion, hold and wait, no preemption, circular wait.']},
{h:'DBMS',p:['DDL: CREATE, ALTER, DROP, TRUNCATE. DML: INSERT, UPDATE, DELETE. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK.','WHERE rows ko group se pehle, HAVING group ke baad filter karta hai.','INNER JOIN sirf match, LEFT JOIN left ki saari rows.']},
{h:'Networks',p:['Ports: FTP 21, SSH 22, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, HTTPS 443.','IPv4 32 bits, IPv6 128 bits, MAC 48 bits.','TCP: reliable, connection. UDP: tez, bina guarantee.']},
{h:'Cybersecurity',p:['Virus ko host file chahiye; worm khud failta hai; trojan achha software banne ka natak karta hai.','Symmetric: ek key (AES). Asymmetric: public + private (RSA). Hash: wapas nahi hota (SHA-256).']},
{h:'Software engineering',p:['Waterfall: step by step, requirement fixed ho tab. Agile: chhote sprint, badlav aasaan.','Black-box: code dekhe bina. White-box: code dekh kar.']}]
export const RAJ_NOTES:Note[]=[
{h:'Nagar aur sansthapak',p:['Ajmer: Ajayaraja · Jodhpur: Rao Jodha (1459) · Bikaner: Rao Bika · Jaipur: Sawai Jai Singh II (1727) · Udaipur: Maharana Udai Singh II · Jaisalmer: Rawal Jaisal.']},
{h:'Mahatvapurn yuddh',p:['Tarain I 1191, II 1192 · Khanwa 1527 · Haldighati 1576 · Dewair 1582.']},
{h:'1857 ki kranti',p:['Nasirabad (28 May) → Neemuch → Erinpura → Auwa → Kota.','Neta: Auwa mein Thakur Kushal Singh; Kota mein Jaydayal aur Mehrab Khan.']},
{h:'Kisan aur Bhil andolan',p:['Bijolia: Vijay Singh Pathik · Eki andolan: Motilal Tejawat · Bhagat andolan: Govind Guru.']},
{h:'Ekikaran',p:['Matsya Union (18 March 1948) se shuru, 1 November 1956 ko vartaman roop.','Greater Rajasthan: 30 March 1949.']},
{h:'Nadiyan',p:['Arab Sagar ki taraf: Luni, Mahi, Sabarmati. Bay of Bengal ki taraf (Yamuna se): Chambal, Banas.','Antarik pravah: Ghaggar, Kantli.']},
{h:'Rajya pratik',p:['Vriksh: Khejri · Pushp: Rohida · Pakshi: Godawan · Pashu: Chinkara (vanya) aur Oont (paaltu).']},
{h:'Chitra aur shilp',p:['Bani-Thani: Kishangarh · Pichwai: Nathdwara · Phad: Shahpura · Blue Pottery: Jaipur · Thewa: Pratapgarh · Molela terracotta: Rajsamand.']},
{h:'Lokdevta',p:['Ramdevji: Ramdevra · Gogaji: Gogamedi · Tejaji: Kharnal · Pabuji: Kolu · Karni Mata: Deshnok.']}]
export const IND_NOTES:Note[]=[
{h:'Samvidhan ke bhaag',p:['Part III Fundamental Rights (12–35) · Part IV DPSP (36–51) · Part IV-A Fundamental Duties (51A).']},
{h:'Zaroori Articles',p:['14 samanta · 17 chhuachhoot ka ant · 19 swatantrata · 21 jeevan · 21A shiksha · 32 upchar · 110 Money Bill · 148 CAG · 280 Finance Commission · 324 Election Commission · 352, 356, 360 emergency · 368 sanshodhan.']},
{h:'Bade sanshodhan',p:['42nd (1976) mini-Constitution · 44th (1978) property Fundamental Right nahi · 61st voting age 18 · 73rd Panchayat · 74th Nagar palika · 86th shiksha · 101st GST.']},
{h:'Swatantrata andolan',p:['1885 Congress · 1905 Bengal vibhajan · 1919 Jallianwala · 1920 Asahyog · 1930 Dandi · 1942 Bharat Chhodo · 1947 Azaadi.']},
{h:'Vayumandal aur monsoon',p:['South-west monsoon: June–September. Tamil Nadu mein zyada baarish north-east monsoon se.']},
{h:'RBI',p:['1 April 1935 sthapna, 1 January 1949 rashtriyakaran. Repo rate: RBI banks ko jis dar par udhaar deta hai. Current dar yahan nahi likhi, kyunki woh badalti rehti hai.']}]
