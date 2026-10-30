# HZS 2026 Frontend


## Dizajn

Figma dizajn:

[HZS 2026 Figma dizajn](TODO-dodati-link)
Samo prvo idite desni klik, duplicate, pa u toj kopiji radite šta hoćete.

Dizajn je rađen na frame-ovima:

- desktop: **1440 × 1024**
- mobile: **390** širine

Ove dve brojke su osnova formule za skaliranje (vidi [Skaliranje sekcija](#skaliranje-sekcija)).

## Pokretanje projekta

Repository URL iz lokalnog `git remote` podešavanja:

```bash
git clone https://github.com/strahinjasokolovic1/hzs-2026.git
cd hzs-2026
npm install
npm run dev
```

Ako koristiš VS Code, opciono možeš otvoriti projekat komandom:

```bash
code .
```

```bash
npm run dev
```
Pokreće Vite development server.

```bash
npm run check
```
Pokreće lint + typecheck + production build. Mora da prođe pre svakog Pull Request-a.

## Struktura projekta

Relevantna trenutna struktura:

```text
hzs-2026/
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.scss
    ├── App.tsx
    ├── index.scss
    ├── main.tsx
    ├── vite-env.d.ts
    ├── assets/
    │   ├── branding/
    │   ├── naslovna/
    │   ├── navbar/
    │   ├── o-takmicenju/
    │   ├── nagrade/
    │   ├── agenda/
    │   ├── radionice/
    │   ├── pitanja/
    │   ├── tim/
    │   ├── partneri/
    │   ├── pravilnik/
    │   ├── prijava/
    │   └── footer/
    ├── components/
    │   ├── -layout/
    │   │   └── Layout.tsx
    │   ├── Example/
    │   │   ├── Example.scss
    │   │   └── Example.tsx
    │   ├── sections/
    │   │   ├── naslovna/
    │   │   │   ├── Naslovna.scss
    │   │   │   └── Naslovna.tsx
    │   │   ├── o-takmicenju/
    │   │   │   ├── OTakmicenju.scss
    │   │   │   └── OTakmicenju.tsx
    │   │   ├── nagrade/
    │   │   │   ├── Nagrade.scss
    │   │   │   └── Nagrade.tsx
    │   │   ├── agenda/
    │   │   │   ├── Agenda.scss
    │   │   │   └── Agenda.tsx
    │   │   ├── radionice/
    │   │   │   ├── Radionice.scss
    │   │   │   └── Radionice.tsx
    │   │   ├── pitanja/
    │   │   │   ├── Pitanja.scss
    │   │   │   └── Pitanja.tsx
    │   │   ├── tim/
    │   │   │   ├── Tim.scss
    │   │   │   └── Tim.tsx
    │   │   ├── partneri/
    │   │   │   ├── Partneri.scss
    │   │   │   └── Partneri.tsx
    │   │   ├── pravilnik/
    │   │   │   ├── Pravilnik.scss
    │   │   │   └── Pravilnik.tsx
    │   │   └── prijava/
    │   │       ├── Prijava.scss
    │   │       └── Prijava.tsx
    │   └── shared/
    │       ├── navbar/
    │       │   ├── Navbar.scss
    │       │   └── Navbar.tsx
    │       └── footer/
    │           ├── Footer.scss
    │           └── Footer.tsx
    ├── pages/
    │   ├── home/
    │   │   └── Home.tsx
    │   ├── main/
    │   │   └── Main.tsx
    │   └── test/
    │       ├── Test.scss
    │       └── Test.tsx
    ├── routes/
    │   └── sectionRoutes.ts
    ├── styles/
    │   ├── _mediaqueries.scss
    │   └── _variables.scss
    └── utils/
        └── fixViewportHeight.ts
```

Napomene:

- `src/pages/` sadrži page komponente (`Home.tsx`, `Main.tsx`) i test stranicu `Test.tsx` (vidi [Testiranje sekcije](#testiranje-sekcije-testtsx)).
- `src/components/sections/` sadrži glavne sekcije sajta.
- `src/components/shared/` sadrži komponente koje se pojavljuju na više mesta: `Navbar` (header) i `Footer`.
- `src/components/-layout/Layout.tsx` renderuje `Navbar` iznad svake stranice.
- `src/routes/sectionRoutes.ts` sadrži listu ruta i id-jeva sekcija.
- `src/styles/` sadrži globalne SCSS tokene.
- `src/utils/fixViewportHeight.ts` popravlja visinu ekrana na browserima koji je pogrešno prijavljuju (vidi [Skaliranje sekcija](#skaliranje-sekcija)).
- `src/assets/<sekcija>/` je folder za slike, svg-eve i ostale assete te sekcije. Svaka sekcija ima svoj folder (prazni folderi imaju `.gitkeep`, slobodno ga obriši kad dodaš prvi fajl).

## Git i GitHub workflow

Glavne grane su:

```text
main
development
```

`main` predstavlja stabilnu/finalnu verziju.

Ne raditi direktne commitove na:

```text
main
development
```

Razvoj se radi preko zasebnih feature ili bugfix grana. Pull Request ide ka `development`, ne direktno ka `main`.

### Kreiranje feature grane

Pre početka zadatka:

```bash
git switch development
git pull origin development
git switch -c agenda
```

Ako si već na ažuriranoj `development` grani, možeš samo:

```bash
git switch -c navbar
```

Naziv feature grane treba da bude jednostavan i da odgovara komponenti ili zadatku (vidi tabelu u [Sekcije i zaduženja](#sekcije-i-zaduženja)).

Primeri:

```text
agenda
navbar
partneri
prijava
```

`git checkout` može da se koristi kao alternativa ako lokalna Git verzija ne podržava `git switch`, ali preferiramo `git switch`.

### Sinhronizacija sa development granom

Pre nego što push-uješ granu i otvoriš Pull Request, proveri da li je `development` dobio nove promene.

```bash
git switch development
git pull origin development
git switch agenda
git merge development
```

Ako postoje konflikti:

1. reši konflikte u fajlovima,
2. proveri da projekat radi,
3. commituj merge/conflict resolution ako Git to traži.

Ako se držiš pravila iz [Kako izbeći merge konflikte](#kako-izbeći-merge-konflikte), konflikata ne bi trebalo da bude.

Zatim:

```bash
git push origin agenda
```

### Pull Request

Pull Request treba da bude:

```text
base: development
compare: tvoja feature/bugfix grana
```

Ne pravimo Pull Request direktno ka `main`.

Pre Pull Request-a proveri:

```bash
npm run check
```

## Rad na komponentama

Glavne HZS 2026 sekcije su već pripremljene u skeletonu:

- Naslovna
- O takmičenju
- Nagrade
- Agenda
- Radionice
- Pitanja
- Tim
- Partneri
- Pravilnik
- Prijava

Pored njih postoje i shared komponente:

- Navbar (header)
- Footer

Obrazac za glavne sekcije:

```text
src/components/sections/<naziv-sekcije>/<Komponenta>.tsx
src/components/sections/<naziv-sekcije>/<Komponenta>.scss
```

Primer:

```text
src/components/sections/agenda/Agenda.tsx
src/components/sections/agenda/Agenda.scss
```

Za svoju sekciju prvenstveno menjaš samo:

```text
Component.tsx
Component.scss
```

u folderu te sekcije, i assete u `src/assets/<naziv-sekcije>/`.

Cilj skeletona je da su folderi i fajlovi za sekcije unapred pripremljeni. Ako radiš npr. Agendu, ne treba da praviš novu `Agenda` komponentu na drugom mestu, nego implementiraš postojeće fajlove:

```text
src/components/sections/agenda/Agenda.tsx
src/components/sections/agenda/Agenda.scss
```

Svaka sekcija već ima root element sa `id`-jem i root klasom, npr.:

```tsx
<section id="agenda" className="agenda"></section>
```

`id` koristi navigacija (ruta `/#/agenda` skroluje do `#agenda`), zato ga **ne menjaj**. Sadržaj sekcije ide unutar tog elementa.

Ako sekciji trebaju podkomponente, podaci, hook-ovi ili helperi, pravi ih **unutar foldera svoje sekcije**:

```text
src/components/sections/pitanja/
├── Pitanja.tsx
├── Pitanja.scss
├── QuestionBubble.tsx
├── QuestionBubble.scss
├── questions.ts
└── useDrag.ts
```

### Home stranica

`src/pages/home/Home.tsx` slaže sve sekcije početne strane redom (Naslovna, O takmičenju, Nagrade, Agenda, Radionice, Pitanja, Tim, Partneri, Pravilnik, Footer). `src/pages/main/Main.tsx` je omotava i skroluje do sekcije koja odgovara ruti.

`Prijava` nije deo početne strane, ona je posebna ruta `/#/prijava` i učitava se lazy (tek kad se otvori).

Rute su definisane u `src/routes/sectionRoutes.ts`:

| Ruta | Sekcija (`id`) |
| --- | --- |
| `/` | `naslovna` |
| `/takmicenje` | `o-takmicenju` |
| `/nagrade` | `nagrade` |
| `/agenda` | `agenda` |
| `/radionice` | `radionice` |
| `/pitanja` | `pitanja` |
| `/tim` | `tim` |
| `/partneri` | `partneri` |
| `/pravilnik` | `pravilnik` |
| `/prijava` | `prijava` (posebna stranica) |

`Navbar` za linkove u meniju treba da koristi `SECTION_ROUTES` iz tog fajla, a ne da ih hardkoduje.

### Testiranje sekcije (`Test.tsx`)

Dok radiš na svojoj sekciji, možeš da je proveriš samu, bez ostalih sekcija, na stranici:

```text
http://localhost:5173/#/test
```

Ta stranica renderuje `src/pages/test/Test.tsx`. U njemu zameniš `Example` svojom sekcijom:

```tsx
import Agenda from '@/components/sections/agenda/Agenda';
import './Test.scss';

const Test = () => {
  return (
    <div className="test-page">
      <div className="test-spacer">prostor iznad sekcije</div>

      <Agenda />

      <div className="test-spacer">prostor ispod sekcije</div>
    </div>
  );
};
```

Iznad i ispod sekcije stoji prazan prugasti prostor (pola visine ekrana). Ako nešto iz tvoje sekcije izlazi van nje (dekoracija, negativan margin, `position: absolute`, animacija), videće se preko pruga, a ne preko tuđe sekcije. Tako odmah vidiš da li će tvoja sekcija "ulaziti" u sekciju iznad ili ispod nje.

`/test` se renderuje bez navbara, da ništa ne prekriva sekciju. Ako testiraš navbar, importuj `Navbar` u `Test.tsx` kao bilo koju sekciju.

**Izmene u `Test.tsx` se ne commituju.** Svi koriste isti fajl, pa bi svaki commit tog fajla napravio merge konflikt. Pre commita ga vrati na original:

```bash
git restore src/pages/test/Test.tsx
```

Ili, ako koristiš `git add .`, posle toga:

```bash
git restore --staged --worktree src/pages/test/Test.tsx
```

### Example komponenta

[`src/components/Example/`](src/components/Example/) služi samo kao mala referenca za strukturu React komponente i SCSS konvencije u ovom projektu. Ne renderuje se u finalnoj aplikaciji.

## Sekcije i zaduženja

| # | Sekcija | Folder | Grana |
| --- | --- | --- | --- |
| 1 | Naslovna (hero) | `sections/naslovna` | `naslovna` |
| 2 | Navbar (header) | `shared/navbar` | `navbar` |
| 3 | O takmičenju | `sections/o-takmicenju` | `o-takmicenju` |
| 4 | Nagrade | `sections/nagrade` | `nagrade` |
| 5 | Agenda | `sections/agenda` | `agenda` |
| 6 | Radionice | `sections/radionice` | `radionice` |
| 7 | Pitanja | `sections/pitanja` | `pitanja` |
| 8 | Tim (org tim) | `sections/tim` | `tim` |
| 9 | Partneri | `sections/partneri` | `partneri` |
| 10 | Pravilnik | `sections/pravilnik` | `pravilnik` |
| 11 | Prijava | `sections/prijava` | `prijava` |
| 12 | Footer | `shared/footer` | `footer` |

### Ponašanje i animacije po sekcijama

Kratak opis onoga što svaka sekcija treba da radi pored samog izgleda iz Figme. Ako nešto nije jasno, pitaj pre implementacije.

1. **Naslovna (hero)**
   Iza glavnog naslova stoji glow (sjaj). Glow povremeno, otprilike na svakih **30 sekundi**, kratko trepne **dva puta** (oba treptaja zajedno traju oko **pola sekunde**). Isti dvostruki treptaj se pokreće i kada se pređe mišem preko naslova (hover).

2. **Navbar (header)**
   Header se ponaša kao na prošlom HZS-u: kada korisnik skroluje **na dole**, header se sakrije, a čim skroluje **na gore**, header se ponovo pojavi.
   Burger meni je jedina navigacija na **svim** veličinama ekrana (i na desktopu), uvek je vidljiv, a ikonica burgera se **neprestano vrti** (beskonačna animacija rotacije).

3. **O takmičenju**
   Dizajn još nije završen. Očekuje se jednostavna, uglavnom statična sekcija sa tekstom.

4. **Nagrade**
   Klikom na nagradu nad njom se upali svetlo i iznad nje se pojavi iznos (suma) nagrade. Svaka nagrada se aktivira zasebno, a **više nagrada može biti aktivno istovremeno** (klik ne gasi ostale).
   Animacije za sveće: **TBD**, Ognjen će objasniti.

5. **Agenda**
   Zeleni deo je statičan, bez animacije.

6. **Radionice**
   Svaka radionica je prikazana kao kapsula. Klikom na kapsulu ona "pukne" (otvori se) i prikaže sadržaj radionice.

7. **Pitanja**
   Pitanja (mehurići/kartice) **stalno lagano lebde i mrdaju se** i mogu da se **prevlače** mišem/prstom (drag). Klikom na pitanje ono "pukne" i prikaže se odgovor.

8. **Tim (org tim)**
   Timovi se menjaju klikom na **strelice** (levo/desno). Pri promeni tima tekst može kratko da zatreperi (flicker) kao efekat prelaza.

9. **Partneri**
   - Glavni kontejner: logo glavnog partnera **konstantno osciluje** (lagano se njiše).
   - Pokretna traka: ostali partneri su na pokretnoj traci na kojoj se **šrafovi okreću**.

10. **Pravilnik**
    Pravilnik je podeljen na strane koje se menjaju klikom na dugme (sledeća/prethodna). Klikom na pauka pušta se Spider-Man muzika ("Spider-Man and His Amazing Friends"). Audio fajl ide u `src/assets/pravilnik/`.

11. **Prijava** (Strahinja)
    Posebna stranica (`/#/prijava`). Pored male maskote zombija tekst se ispisuje slovo po slovo, kao da se kuca (typewriter efekat).

12. **Footer**
    Skalira se istom formulom kao i sekcije (vidi [Skaliranje sekcija](#skaliranje-sekcija)), tako da na svakom ekranu izgleda kao u Figmi.

## Kako izbeći merge konflikte

Skeleton je napravljen tako da svako radi **samo u svojim fajlovima**. Ako se svi drže ovih pravila, merge konflikata neće biti.

Menjaš samo:

```text
src/components/sections/<tvoja-sekcija>/   (ili shared/navbar, shared/footer)
src/assets/<tvoja-sekcija>/
```

Ne menjaš (ovi fajlovi su već popunjeni za sve sekcije):

```text
src/App.tsx
src/main.tsx
src/index.scss
src/App.scss
src/pages/home/Home.tsx
src/pages/main/Main.tsx
src/pages/test/Test.tsx      (lokalno menjaš za testiranje, ali ne commituješ)
src/pages/test/Test.scss
src/components/-layout/Layout.tsx
src/routes/sectionRoutes.ts
src/styles/_variables.scss
src/styles/_mediaqueries.scss
src/utils/
vite.config.ts
package.json / package-lock.json
```

Pravila:

- Podkomponente, podatke (`.ts` sa listama), hook-ove i helpere drži **u folderu svoje sekcije**, ne u zajedničkim folderima.
- Sve CSS klase počinju nazivom sekcije (`.agenda-card`, `.pitanja-bubble`). SCSS fajlovi nisu CSS Modules, klase su globalne, pa generička klasa iz jedne sekcije može da pokvari drugu.
- `@keyframes` takođe imenuj sa prefiksom sekcije (`@keyframes naslovna-glow-blink`), iz istog razloga.
- Ako ti treba **nova biblioteka** (npm paket) ili **novi globalni token** (boja, font, breakpoint), ne dodaji ga u svojoj grani. Javi se timu. Dodaće se jednom, u posebnom malom PR-u ka `development`, a ti posle uradiš `git merge development` u svoju granu.
- Ne formatiraj i ne "sređuj" tuđe fajlove.

## Skaliranje sekcija

Sekcije su dizajnirane u Figmi na fiksnom frame-u (desktop **1440 × 1024**, mobile **390** širine). Cilj je da na bilo kom ekranu sekcija izgleda **isto kao u Figmi, samo proporcionalno uvećana ili umanjena**, i da desktop sekcija stane u jedan ekran (full screen). Zato se dimenzije ne pišu u fiksnim `px`, nego preko formule.

### 1. Visina ekrana: `--app-dvh`

U `src/index.scss` su definisane CSS promenljive:

```scss
:root {
  --app-vh: 1vh;
  --app-svh: 1vh;
  --app-dvh: 1vh;
}

@supports (height: 1svh) {
  :root {
    --app-svh: 1svh;
    --app-dvh: 1dvh;
  }
}
```

`var(--app-dvh)` je **1% visine ekrana**. Koristi se umesto `vh`/`dvh` jer:

- `100vh` na telefonima uključuje i deo ispod trake za adresu, pa sekcija bude viša od vidljivog dela ekrana,
- neki browseri (izmereno: Firefox na Androidu) prijavljuju `100svh`/`100dvh` mnogo veće od stvarno vidljivog dela ekrana.

`src/utils/fixViewportHeight.ts` (poziva se u `main.tsx`) izmeri stvarnu vidljivu visinu i **samo kad je browser očigledno pogrešio** prepiše `--app-svh` / `--app-dvh` / `--app-vh` tačnom vrednošću. U ispravnim browserima ne menja ništa. Ponovo računa samo kad se promeni širina (okretanje telefona), da se sekcije ne bi pomerale dok traka za adresu nestaje i pojavljuje se pri skrolovanju.

Sekcija **ne mora** da bude visoka ceo ekran: visina treba da prati sadržaj (visina platna ili sadržaj + `padding-block`), da ne ostaje veliki prazan prostor na ekranima drugačijih proporcija od Figme. `--app-svh` se koristi za širinu platna (ispod), da desktop sekcija i dalje stane u jedan ekran.

Ako sekcija baš treba da bude full screen:

```scss
.agenda {
  height: calc(100 * var(--app-dvh));
}
```

### 2. Širina "platna": `--<sekcija>-design-width`

Svaki SCSS fajl sekcije već na početku ima:

```scss
.agenda {
  --agenda-design-width: min(100vw, calc(140.625 * var(--app-dvh)));
}
```

Ovo je širina zamišljenog Figma frame-a (1440 × 1024) kada se on uklopi u trenutni ekran:

- `100vw` je cela širina ekrana.
- `140.625 * var(--app-dvh)` je širina koju bi frame imao kada bi njegova visina (1024) bila tačno visina ekrana. Broj dolazi iz odnosa stranica frame-a: `1440 / 1024 * 100 = 140.625` (pomnoženo sa 100 jer je `--app-dvh` 1% visine).
- `min(...)` uzima manju od te dve vrednosti:
  - na ekranu koji je "uži/viši" od 1440:1024 platno je široko kao ekran,
  - na ekranu koji je "širi/niži" (npr. 1920 × 1080, laptop sa trakama browsera) platno je ograničeno visinom, pa cela sekcija i dalje **staje u jedan ekran** bez skrolovanja unutar sekcije.

Kad je platno uže od ekrana, sadržaj centriraj, a pozadinu razvuci preko cele širine:

```scss
.agenda {
  width: 100%;          // pozadina preko celog ekrana
}

.agenda-content {
  width: var(--agenda-design-width);
  margin-inline: auto;  // sadržaj centriran
}
```

### 3. Pretvaranje vrednosti iz Figme

Svaka vrednost iz Figme (širina, visina, padding, margin, `top`/`left`, font-size, letter-spacing, border-radius...) piše se kao:

```scss
calc(var(--<sekcija>-design-width) * <vrednost-iz-figme> / 1440)
```

Primer: naslov u Figmi ima `font-size: 72px`, kartica je široka `595px` i odmaknuta `80px` od leve ivice:

```scss
.agenda-title {
  font-size: calc(var(--agenda-design-width) * 72 / 1440);
}

.agenda-card {
  width: calc(var(--agenda-design-width) * 595 / 1440);
  margin-left: calc(var(--agenda-design-width) * 80 / 1440);
}
```

Šta to daje na različitim ekranima (za `72px` naslov):

| Ekran | `--agenda-design-width` | Veličina naslova |
| --- | --- | --- |
| 1440 × 1024 (kao Figma) | `min(1440, 1440) = 1440px` | `72px` |
| 1920 × 1080 | `min(1920, 1518.75) = 1518.75px` | `≈ 75.9px` |
| 1280 × 800 | `min(1280, 1125) = 1125px` | `56.25px` |

Dakle, sve u sekciji se skalira **istim faktorom**, pa raspored ostaje identičan Figmi.

### 4. Mobile

Za telefone se koristi mobile frame (390 širine). U SCSS fajlu sekcije već postoji:

```scss
@media #{$mobile} {
  .agenda {
    --agenda-mobile-design-width: 100vw;
  }
}
```

i vrednosti iz mobile Figme se pišu sa `/ 390`:

```scss
@media #{$mobile} {
  .agenda-title {
    font-size: calc(var(--agenda-mobile-design-width) * 32 / 390);
  }
}
```

Na telefonu širine 360px to je `360 * 32 / 390 ≈ 29.5px`.

Mobile sekcije obično nisu ograničene na jedan ekran (skroluju se), pa je platno samo `100vw`. Ako i mobile sekcija mora da stane u jedan ekran, ograniči je visinom kao na desktopu (`min(100vw, calc(<390 / visina-frame-a * 100> * var(--app-svh)))`).

### 5. Zajednička veličina naslova

U `_variables.scss` postoji token `$section-heading-font-size` (72px iz Figme) koji koristi `--section-design-width`. Ako ga koristiš, u root klasi svoje sekcije dodaj:

```scss
.agenda {
  --agenda-design-width: min(100vw, calc(140.625 * var(--app-dvh)));
  --section-design-width: var(--agenda-design-width);
}

.agenda-title {
  font-size: $section-heading-font-size;
  line-height: $section-heading-line-height;
}
```

### Pravila za skaliranje

- Ne piši fiksne `px` vrednosti za layout sekcije. Koristi formulu.
- Ne koristi `100vh` / `100dvh` direktno. Koristi `calc(100 * var(--app-dvh))`.
- Delilac je uvek širina frame-a iz kog je vrednost: `1440` za desktop, `390` za mobile.
- Izuzeci (fiksni `px`) su dozvoljeni samo za stvari koje ne treba da se skaliraju (npr. `1px` border, minimalna veličina klik-zone).

## Naming konvencije

Kod treba da bude na engleskom gde god je praktično:

- nazivi varijabli,
- funkcije,
- helper funkcije,
- konstante,
- CSS/SCSS klase.

Poštuj postojeće nazive komponenti i fajlova iz skeletona, čak i kada su na srpskom.

Konvencije:

```text
React components: PascalCase
functions/variables: camelCase
constants: UPPER_SNAKE_CASE
CSS/SCSS classes: kebab-case
SCSS file: isti naziv kao komponenta
```

Primer:

```tsx
const Agenda = () => {
  const activeItem = 0;

  return <section id="agenda" className="agenda"></section>;
};
```

```scss
.agenda {}
.agenda-card {}
```

Izbegavaj generičke klase ako postoji mogućnost konflikta:

```text
.container
.wrapper
.box
```

Preferiraj specifične klase:

```text
.agenda-container
.navbar-wrapper
.radionice-card
```

## TypeScript

Sav React kod piše se u:

```text
.tsx
```

Ostali TypeScript kod piše se u:

```text
.ts
```

Pravila:

- ne koristiti `any` osim ako je stvarno neophodno,
- ne komplikovati tipove bez potrebe,
- uklanjati neiskorišćene promenljive i importove,
- koristiti postojeći alias `@` za import iz `src`.

Primer alias importa:

```tsx
import Navbar from '@/components/shared/navbar/Navbar';
```

## SCSS

Projekat koristi Sass/SCSS.

Svaka glavna sekcija ima svoj `.tsx` i `.scss` fajl. SCSS fajl stoji uz komponentu.

Primer:

```text
Agenda.tsx
Agenda.scss
```

Komponenta treba da importuje svoj SCSS:

```tsx
import './Agenda.scss';
```

Ne koristi se Tailwind CSS. Styling se radi kroz SCSS.

### Globalne promenljive

Globalni SCSS tokeni nalaze se u:

```text
src/styles/_variables.scss
src/styles/_mediaqueries.scss
```

Vite konfiguracija u `vite.config.ts` ih automatski dodaje svakom SCSS fajlu:

```scss
@use "@/styles/variables" as *;
@use "@/styles/mediaqueries" as *;
```

Zbog toga ih u komponentnim SCSS fajlovima nije potrebno ručno importovati.

Trenutni color tokeni:

```scss
$color-light-green: #C4F2B5;
$color-green: #76E671;
$color-dark-green: #1DBB61;

$color-light-purple: #89198E;
$color-purple: #633174;
$color-dark-purple: #3B0D4A;

$color-gray: #6A717C;
$color-dark-gray: #4B4E53;

$color-white: #E3E9F2;
$color-black: #1C160D;
```

> **Čista bela `#FFFFFF` i čista crna `#000000` se ne koriste.** Gde u dizajnu piše "bela" ili "crna", koristi `$color-white` (`#E3E9F2`) i `$color-black` (`#1C160D`). Isto važi i za `white`, `black`, `#fff`, `#000`, `rgb(255, 255, 255)` i `rgb(0, 0, 0)`.

Nemoj hardkodovati brand boje po komponentama ako već postoji odgovarajući token.

Koristi:

```scss
color: $color-dark-purple;
background: $color-light-green;
```

umesto:

```scss
color: #3b0d4a;
```

Trenutni font tokeni:

```scss
$font-display: 'Edit Undo BRK', monospace;
$font-accent: 'VT323', monospace;
$font-body: 'Roboto', sans-serif;
```

Fontovi `VT323` i `Roboto` se učitavaju sa Google Fonts u `index.html`. Font `Edit Undo BRK` nije na Google Fonts. Njegov fajl (`.woff2`/`.ttf`) treba dodati u `src/assets/fonts/` i registrovati ga sa `@font-face` u `src/index.scss`. Dok se to ne uradi, naslovi sa `$font-display` se prikazuju u rezervnom `monospace` fontu.

Trenutni font weight tokeni:

```scss
$font-regular: 400;
```

### Media queries

Breakpoint tokeni nalaze se u `src/styles/_mediaqueries.scss`.

Trenutno postoje:

```scss
$small-mobile: 'only screen and (max-width: 390px)';
$mobile: 'only screen and (max-width: 768px)';
$tablet: 'only screen and (min-width: 769px) and (max-width: 1024px)';
$desktop: 'only screen and (min-width: 1025px)';
```

Ne hardkodovati nasumične breakpoint vrednosti po sekcijama ako postoji odgovarajući token.

Primer:

```scss
.agenda-container {
  display: grid;
}

@media #{$mobile} {
  .agenda-container {
    display: block;
  }
}
```

## Responsive dizajn

Komponente treba razvijati tako da rade na mobile, tablet i desktop širinama, prednost imaju telefoni, pa desktop pa tableti.


Praktična pravila:

- prvo proveri kako se sekcija ponaša na desktop i mobile prikazu,
- koristi postojeće media query tokene,
- ne uvodi proizvoljne breakpointe ako postojeći pokrivaju slučaj,
- ne oslanjaj layout na fiksne širine ako sadržaj treba da se prilagođava, koristi [formulu za skaliranje](#skaliranje-sekcija).

## Assets

### `src/assets`

Koristi ga za slike, ikonice, audio i druge assete koje importuješ direktno iz React/TypeScript koda. Svaka sekcija ima svoj folder `src/assets/<sekcija>/`.

Primer:

```tsx
import mascotImage from '@/assets/prijava/zombie-mascot.svg';

const Mascot = () => {
  return <img src={mascotImage} alt="Maskota zombi" />;
};
```

### Alt tekst

Za slike:

- ako slika prenosi relevantan sadržaj, koristi smislen `alt`,
- ako je slika čisto dekorativna, koristi prazan alt.

Primer dekorativne slike:

```tsx
<img src={decoration} alt="" />
```

## Najvažnija pravila

- Ne commitovati direktno na `main`.
- Ne commitovati direktno na `development`.
- Novu granu praviti iz ažuriranog `development`.
- Pull Request ide ka `development`.
- Ne merge-ovati direktno u `main`.
- Menjati samo fajlove svoje sekcije i `src/assets/<sekcija>/` (vidi [Kako izbeći merge konflikte](#kako-izbeći-merge-konflikte)).
- Ne menjati `id` root elementa sekcije.
- Ne commitovati izmene u `src/pages/test/Test.tsx`.
- Sve CSS klase i `@keyframes` imaju prefiks sekcije.
- Dimenzije iz Figme pisati preko formule za skaliranje, ne u fiksnim `px`.
- Ne hardkodovati globalne boje i breakpointove ako postoje SCSS tokeni.
- Ne koristiti čistu belu `#FFFFFF` i čistu crnu `#000000`, nego `$color-white` i `$color-black`.
- Koristi SCSS tokene iz `src/styles/`.
- Pisati TypeScript (`.tsx` za React komponente, `.ts` za ostalu TS logiku).
- Pre Pull Request-a proveriti:

```bash
npm run check
```
