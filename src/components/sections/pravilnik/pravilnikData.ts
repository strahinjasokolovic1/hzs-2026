export interface RuleArticle {
  title: string;
  text: string;
}

// Pravilnik takmicenja (public/pravilnik.pdf, sa hzs.fonis.rs): uvod, dani finala i clanovi 1-38.
// Na kamen staje oko 450-500 znakova teksta po strani (i na desktopu i na telefonu); duzi clanovi
// imaju malo sitniji tekst (Pravilnik.tsx, LONG_PAGE_CHARS).
export const RULE_ARTICLES: RuleArticle[] = [
  {
    title: 'Hakaton za srednjoškolce',
    text: "Hakaton za srednjoškolce (u nastavku Hakaton) je takmičenje koje organizuje Udruženje studenata informatike FONIS sa Fakulteta organizacionih nauka. Na takmičenju učestvuju timovi od po tri do četiri člana i pravo učešća imaju svi srednjoškolci na teritoriji Republike Srbije. Učešće je besplatno.",
  },
  {
    title: 'Prvi dan finala',
    text: "Takmičari će prisustvovati svečanom otvaranju takmičenja, nakon čega sledi predstavljanje teme Hakatona od strane organizatora. Potom će timovi imati na raspolaganju 24 sata da uz podršku timskih mentora programiraju i pripreme prezentacije svojih rešenja. U tom periodu, timovi će imati dva termina konsultacija sa stručnim mentorima koji su zaposleni na Fakultetu organizacionih nauka, istaknuti alumni članovi FONIS-a ili predstavnici kompanije pokrovitelja.",
  },
  {
    title: 'Drugi dan finala',
    text: "Nakon isteka vremena koje je predviđeno za programiranje, slede prezentacije softverskih rešenja pred stručnim žirijem po redosledu koji je određen na otvaranju. Prilikom prezentovanja finalnih rešenja, takmičari imaju deset minuta za predstavljanje svoje ideje i rešenja stručnom žiriju, nakon čega žiri ima pet minuta za dodatna pitanja koja postavlja timu. Prezentacije rešenja su javne. Nakon odluke stručnog žirija sledi proglašenje pobednika i svečano zatvaranje takmičenja.",
  },
  {
    title: 'Član 1',
    text: "Na takmičenje se mogu prijaviti učenici srednjih škola na teritoriji Republike Srbije. Prijave mogu biti individualne ili timske. Od individualnih prijava organizatori formiraju timove. Timske prijave moraju biti od tri do četiri člana, gde samo jedan član tima šalje prijavu za ceo tim u kojoj navodi ko su ostali članovi. Prijave se šalju na zvaničnu veb stranicu Hakatona (hzs.fonis.rs).",
  },
  {
    title: 'Član 2',
    text: "Naziv tima mora biti bez nepristojnih izraza, verskih, seksualnih, nacionalnih i sličnih diskriminacija kao i bez sadržaja koji je uvredljiv.",
  },
  {
    title: 'Član 3',
    text: "Prijava i učešće na takmičenju su besplatni.",
  },
  {
    title: 'Član 4',
    text: "Finalisti koji su maloletna lica moraju imati potpisanu i overenu saglasnost zakonskog staratelja o učešću na takmičenju, koja će im biti dostavljena od strane organizatora.",
  },
  {
    title: 'Član 5',
    text: "Nagrade koje su predviđene za pobednike predstavljaju vaučere za kupovinu u navedenom iznosu u unapred dogovorenoj prodavnici tehnike i tehničke opreme.",
  },
  {
    title: 'Član 6',
    text: "Nakon zatvaranja prijava, organizatori Hakatona će izvršiti selekciju koja se sastoji iz tri kruga. Prvi krug selekcije se sprovodi na osnovu popunjene prijave. Nakon toga sledi onlajn IT test koji se radi timski. Najbolje plasirani prisustvovaće radionicama. Treći krug selekcije predstavlja domaći zadatak u vidu projektnog rada. Nakon pregledanja domaćih zadataka biće odabrani takmičari koji će učestvovati na samom finalu Hakatona.",
  },
  {
    title: 'Član 7',
    text: "Prolaz u drugi krug selekcije i pohađanje radionica mogu ostvariti najviše tri tima iz iste škole. Ukoliko je tim mešovit, tj. ukoliko članovi tima pohađaju različite škole, vodi se kao predstavnički tim svih škola čiji su učenici članovi tima.",
  },
  {
    title: 'Član 8',
    text: "Prisustvo bar dva člana tima na online radionici je neophodno. Timovi koji ne ispune ovaj uslov, biće diskvalifikovani.",
  },
  {
    title: 'Član 9',
    text: "U finalu Hakatona će se takmičiti deset timova, pri čemu organizator zadržava pravo da promeni broj timova u finalu takmičenja.",
  },
  {
    title: 'Član 10',
    text: "Na finalni deo takmičenja može proći najviše dva tima iz iste škole. Ukoliko je tim mešovit, tj. ukoliko članovi tima pohađaju različite škole, vodi se kao predstavnički tim svih škola čiji su učenici članovi tima.",
  },
  {
    title: 'Član 11',
    text: "Finale se održava uživo na Fakultetu organizacionih nauka. O tačnoj satnici i detaljnim informacijama o takmičenju učesnici se blagovremeno obaveštavaju.",
  },
  {
    title: 'Član 12',
    text: "Finalisti samostalno i uz pomoć dodeljenih timskih mentora izrađuju softversko rešenje. Mentore dodeljuje organizator takmičenja.",
  },
  {
    title: 'Član 13',
    text: "Vreme za izradu softverskog rešenja je 24 sata.",
  },
  {
    title: 'Član 14',
    text: "Finalisti mogu koristiti svoje ili računare obezbeđene od strane organizatora. Ukoliko se opredele za rad na obezbeđenim računarima moraju imati zaključen ugovor o korišćenju istih, koji će im biti dostavljen od strane organizatora. Ukoliko je takmičar maloletan ugovor potpisuje njegov zakonski staratelj, odnosno roditelj. Na računarima obezbeđenim od strane organizatora nije dozvoljena.",
  },
  {
    title: 'Član 15',
    text: "Finalistima je strogo zabranjeno korišćenje bilo koje druge opreme iz računarskog centra osim one za koju je zaključen ugovor.",
  },
  {
    title: 'Član 16',
    text: "Takmičari snose odgovornost za eventualnu štetu koju prouzrokuju na fakultetskoj opremi i/ili imovini.",
  },
  {
    title: 'Član 17',
    text: "Svaka prostorija u kojoj se održava hakaton imaće dežurnu osobu koja će paziti da takmičari poštuju navedena pravila, ali i koja će biti zadužena da im odgovori na sva pitanja koja se ne odnose na samo takmičenje.",
  },
  {
    title: 'Član 18',
    text: "Takmičarima je dozvoljena upotreba mobilnih telefona i interneta.",
  },
  {
    title: 'Član 19',
    text: "Takmičari će imati priliku da koriste tehnologije po svom izboru i neće biti ograničenja od strane organizatora po pitanju konkretnih tehničkih rešenja.",
  },
  {
    title: 'Član 20',
    text: "Takmičari će imati priliku da u svakom trenutku konsultuju organizatore ukoliko im zadatak nije potpuno tehnički jasan.",
  },
  {
    title: 'Član 21',
    text: "Finalisti moraju u svakom momentu takmičenja imati istaknutu akreditaciju koju će dobiti prilikom registracije.",
  },
  {
    title: 'Član 22',
    text: "Celokupno rešenje mora biti napravljeno za vreme trajanja Hakatona. Zabranjeno je, osim u slučaju konsultacija sa stručnim i timskim mentorima, komunicirati sa osobama van tima o temi Hakatona i rešenju na kome tim radi.",
  },
  {
    title: 'Član 23',
    text: "Rešenje koje takmičari predaju organizatoru na uvid ne sme da sadrži nikakve maliciozne softvere.",
  },
  {
    title: 'Član 24',
    text: "Finalisti su u obavezi da prezentuju svoje rešenje.",
  },
  {
    title: 'Član 25',
    text: "Prezentacije rešenja su javne, što znači da je dozvoljeno prisustvo profesora, rodbine i prijatelja takmičara.",
  },
  {
    title: 'Član 26',
    text: "Prilikom prezentovanja finalnih rešenja, takmičari imaju deset minuta za predstavljanje svoje ideje i rešenja stručnom žiriju, nakon čega žiri ima pet minuta za dodatna pitanja koja postavlja timu.",
  },
  {
    title: 'Član 27',
    text: "Pobednike Hakatona bira stručni žiri prema unapred utvrđenim kriterijumima od strane organizatora takmičenja.",
  },
  {
    title: 'Član 28',
    text: "Takmičarima će tokom finala biti omogućeno napuštanje prostorija Fakulteta organizacionih nauka radi odmora na svežem vazduhu samo uz pratnju organizatora takmičenja, i to u okolini fakulteta.",
  },
  {
    title: 'Član 29',
    text: "Takmičarima su tokom finala obezbeđena četiri obroka, užine i osveženje u vidu bezalkoholnih napitaka.",
  },
  {
    title: 'Član 30',
    text: "Takmičari na finale sa sobom mogu poneti hranu i sve vrste napitaka izuzev alkoholnih i energetskih pića.",
  },
  {
    title: 'Član 31',
    text: "Takmičarima će tokom finala biti ograničena konzumacija energetskih pića obezbeđenih od strane organizatora takmičenja.",
  },
  {
    title: 'Član 32',
    text: "Takmičari snose sopstvenu odgovornost za konzumaciju kofeina i energetskih napitaka.",
  },
  {
    title: 'Član 33',
    text: "Takmičari se obavezuju da će obavestiti organizatore o alergijama na hranu, posebnim režimima ishrane ili posebnim zdravstvenim stanjima.",
  },
  {
    title: 'Član 34',
    text: "Svaki akt fizičkog ili verbalnog nasilja će biti sankcionisan. Verbalno nasilje uključuje: vređanje na osnovu pola, fizičkog izgleda, zdravstvenog stanja, seksualne orijentacije, veroispovesti, nacionalnosti, zastrašivanje ostalih takmičara i svaki drugi oblik ponašanja koje dovodi do trenutnog ili trajnog ugrožavanja psihičkog i/ili emocionalnog zdravlja i dostojanstva.",
  },
  {
    title: 'Član 35',
    text: "Takmičari su saglasni da: a) Neće lažno svedočiti ili objaviti neistinu koja bi mogla da ošteti druge takmičare Hakatona, organizatora, partnere i prijatelje takmičenja. b) Neće prezentovati rešenje koje je nezakonito, nepristojno, preteće, koje sadrži pornografski sadržaj, koje je uznemirujuće, rasno ili etnički uvredljivo, ili podstiče nasilje ili ponašanje koje se može smatrati krivičnim delom. c) Neće postavljati reklame ili promovisati poslovanje svojih roditelja, prijatelja ili poznanika.",
  },
  {
    title: 'Član 36',
    text: "Takmičari se slažu da se njihovi lični podaci mogu koristiti samo u svrhe promocije Hakatona.",
  },
  {
    title: 'Član 37',
    text: "Takmičari se slažu da se njihovi kontakt podaci mogu koristiti u svrhe obaveštavanja o datom takmičenju ili sličnim projektima organizatora Hakatona.",
  },
  {
    title: 'Član 38',
    text: "Ukoliko ne postoji dovoljan broj individualnih prijava za formiranje tima, te prijave se neće uzeti u opticaj.",
  },
  {
    title: 'Kontakt',
    text: "Za sva dodatna pitanja i nedoumice možete nas kontaktirati na mejl hzs@fonis.rs.",
  },
];

// Koliko clanova (redom) ide na svaku stranu kamena: kratki clanovi su po dva (23-25 po tri) na
// strani, da ne ostaje prazan kamen; sami su samo dugi clanovi. Izmereno u browseru (sa manjim
// naslovima na stranama sa vise clanova): najpunija strana zauzima ~95% kamena.
const ARTICLES_PER_PAGE = [1, 1, 1, 1, 2, 2, 1, 1, 2, 2, 2, 1, 2, 2, 2, 2, 3, 2, 2, 2, 2, 1, 1, 2, 2];

export const RULE_PAGES: RuleArticle[][] = ARTICLES_PER_PAGE.map((count, page) => {
  const start = ARTICLES_PER_PAGE.slice(0, page).reduce((sum, size) => sum + size, 0);
  return RULE_ARTICLES.slice(start, start + count);
});
