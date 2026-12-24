export type Night = { d: string; day: string; title: string; who: string; hrs: string; what: string; img: string; tone: string; ink: string; art: 'circle' | 'stripes' | 'split' | 'dots' | 'arc' | 'grid' };
export const NIGHTS: Night[] = [
  { d: 'wt', day: 'Wtorek', title: 'Polski jazz', who: 'płyty: Ola Wierzbicka', hrs: '18:00–24:00', what: 'Komeda, Stańko, Namysłowski, Novi Singers. Tylko polskie tłoczenia z lat 60. i 70.', img: 'v02', tone: '#E4572E', ink: '#141210', art: 'circle' },
  { d: 'śr', day: 'Środa', title: 'Cały album', who: 'odsłuch od A1 do B5', hrs: '18:00–24:00', what: 'O 20:00 jedna płyta w całości. Przez 40 minut nie podajemy przy barze i nie rozmawiamy.', img: 'v06', tone: '#EFE6D3', ink: '#141210', art: 'split' },
  { d: 'czw', day: 'Czwartek', title: 'Soul i bossa', who: 'płyty: Kuba Lis', hrs: '18:00–24:00', what: 'Brazylia, Filadelfia, trochę Detroit. Głośniej niż w środę, ciszej niż w piątek.', img: 'k02', tone: '#1F6F5C', ink: '#EFE6D3', art: 'arc' },
  { d: 'pt', day: 'Piątek', title: 'Dwa gramofony', who: 'dwóch gości, set na zmianę', hrs: '18:00–02:00', what: 'Od 21:00 dwie osoby grają na zmianę po jednym utworze. Tylko winyl, bez laptopa.', img: 'v05', tone: '#C8321F', ink: '#EFE6D3', art: 'stripes' },
  { d: 'sob', day: 'Sobota', title: 'Nocna audycja', who: 'na żywo, jak w radiu', hrs: '18:00–02:00', what: 'O 22:00 audycja na żywo z mikrofonem przy barze. Zapowiedzi, dedykacje, bez reklam.', img: 'v03', tone: '#26408B', ink: '#EDC23B', art: 'dots' },
  { d: 'nd', day: 'Niedziela', title: 'Cicho', who: 'ambient i fortepian', hrs: '17:00–23:00', what: 'Sakamoto, Yoshimura, Satie. Herbata z rumem i stoliki rozsunięte szerzej.', img: 'g02', tone: '#8A8478', ink: '#141210', art: 'grid' },
];

export type Drink = { no: string; name: string; what: string; price: number; img: string; kind: 'mocne' | 'lekkie' | 'bez' ; dur: string };
export const SIDES: { side: string; title: string; note: string; items: Drink[] }[] = [
  { side: 'A', title: 'Nasze', note: 'koktajle wymyślone przy tym barze', items: [
    { no: 'A1', name: 'Lampa', what: 'bourbon, syrop z palonego masła, gorzka pomarańcza', price: 38, img: 'k01', kind: 'mocne', dur: '3:12' },
    { no: 'A2', name: 'Szum', what: 'gin, wermut wytrawny, solanka z oliwek, kropla oleju z bazylii', price: 36, img: 'k03', kind: 'mocne', dur: '2:48' },
    { no: 'A3', name: 'Fala średnia', what: 'rum jamajski, kawa z cold brew, wanilia, piana z kokosa', price: 37, img: 'k06', kind: 'lekkie', dur: '4:05' },
    { no: 'A4', name: '93,3', what: 'mezcal, grejpfrut, sól z chili, tonik z pigwy', price: 39, img: 'k02', kind: 'mocne', dur: '3:33' },
    { no: 'A5', name: 'Eter', what: 'wódka żytnia, sok z zielonego jabłka, koper, wino musujące', price: 35, img: 'k04', kind: 'lekkie', dur: '2:21' },
    { no: 'A6', name: 'Kryształek', what: 'sake, liczi, biały wermut, w kieliszku na nóżce', price: 36, img: 'k01', kind: 'lekkie', dur: '3:58' },
  ]},
  { side: 'B', title: 'Klasyki i bez procentów', note: 'te same od lat, robione po bożemu', items: [
    { no: 'B1', name: 'Old Fashioned', what: 'bourbon, cukier demerara, angostura, skórka z pomarańczy opalana przy stoliku', price: 38, img: 'v05', kind: 'mocne', dur: '4:40' },
    { no: 'B2', name: 'Martini', what: 'gin albo wódka, wermut, oliwka albo skórka z cytryny', price: 36, img: 'k04', kind: 'mocne', dur: '3:02' },
    { no: 'B3', name: 'Negroni', what: 'gin, Campari, słodki wermut, lód w jednym kawałku', price: 36, img: 'k05', kind: 'mocne', dur: '3:15' },
    { no: 'B4', name: 'Daiquiri', what: 'biały rum, limonka, cukier, nic więcej', price: 34, img: 'k03', kind: 'lekkie', dur: '2:30' },
    { no: 'B5', name: 'Cisza', what: 'herbata earl grey na zimno, miód lipowy, cytryna, tonik', price: 24, img: 'k02', kind: 'bez', dur: '2:10' },
    { no: 'B6', name: 'Przerwa', what: 'sok z rabarbaru, rozmaryn, woda gazowana', price: 22, img: 'k03', kind: 'bez', dur: '1:55' },
    { no: 'B7', name: 'Strojenie', what: 'kawa z cold brew, tonik, skórka z pomarańczy', price: 22, img: 'k06', kind: 'bez', dur: '2:40' },
  ]},
];
export const FOOD = [
  ['Tost z grillowanym serem', 'cheddar, comté, cebula duszona w piwie, ogórek kiszony obok', 32],
  ['Oliwki i migdały', 'ciepłe, z rozmarynem i skórką z cytryny', 18],
  ['Tatar z buraka', 'żółtko, chrzan, kapary, pieczywo na zakwasie', 29],
  ['Deska serów', 'trzy polskie sery z gospodarstw, konfitura z pigwy', 42],
  ['Czekolada i sól', 'kostka gorzkiej czekolady 70% do każdego espresso martini', 9],
] as const;

export const ALBUMS = [
  { date: '18.11', artist: 'Krzysztof Komeda', album: 'Astigmatic', year: 1966, len: '37 min', seats: 9 },
  { date: '25.11', artist: 'Alice Coltrane', album: 'Journey in Satchidananda', year: 1971, len: '39 min', seats: 14 },
  { date: '02.12', artist: 'Marek Grechuta & Anawa', album: 'Korowód', year: 1971, len: '40 min', seats: 18 },
  { date: '09.12', artist: 'Bill Evans Trio', album: 'Sunday at the Village Vanguard', year: 1961, len: '41 min', seats: 20 },
  { date: '16.12', artist: 'Czesław Niemen', album: 'Enigmatic', year: 1970, len: '38 min', seats: 20 },
  { date: '23.12', artist: 'Ryuichi Sakamoto', album: 'BTTB', year: 1998, len: '44 min', seats: 20 },
];
