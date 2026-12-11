import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import {
  CAPTAIN_NOTE,
  EMAIL_REGEX,
  EMPTY_MEMBER,
  GRADES,
  HEARD_FROM_OPTIONS,
  INDIVIDUAL_QUESTIONS,
  LIMITS,
  MEMBER_FIELDS,
  PHONE_REGEX,
  ROLE_OPTIONS,
  TEAM_QUESTIONS,
  type ApplicationType,
  type HeardFrom,
  type IndividualTextKey,
  type Member,
  type MemberKey,
  type Role,
  type TeamTextKey,
} from './prijavaData';
import {
  submitApplication,
  type ApplicationPayload,
} from './submitApplication';
import './Prijava.scss';
import { FLASK_BUBBLES as FLASK_OUTER_BUBBLES } from './flaskBubbles';

import naslovPrijavaImg from '@/assets/prijava/naslov-prijava.png';
import naslovTipCetvrtogImg from '@/assets/prijava/naslov-tip-cetvrtog.png';
import naslovClan1Img from '@/assets/prijava/naslov-clan-1.png';
import naslovClan2Img from '@/assets/prijava/naslov-clan-2.png';
import naslovClan3Img from '@/assets/prijava/naslov-clan-3.png';
import naslovClan4Img from '@/assets/prijava/naslov-clan-4.png';
import dugmeCeoTimImg from '@/assets/prijava/dugme-ceo-tim.png';
import dugmeIndividualnaImg from '@/assets/prijava/dugme-individualna.png';
import dugmeFaliClanImg from '@/assets/prijava/dugme-fali-clan.png';
import epruvetaImeImg from '@/assets/prijava/epruveta-ime.png';
import epruvetaGradImg from '@/assets/prijava/epruveta-grad.png';
import epruvetaSkolaImg from '@/assets/prijava/epruveta-skola.png';
import epruvetaRazredImg from '@/assets/prijava/epruveta-razred.png';
import epruvetaTelefonImg from '@/assets/prijava/epruveta-telefon.png';
import epruvetaEmailImg from '@/assets/prijava/epruveta-email.png';
import strelicaRazredImg from '@/assets/prijava/strelica-razred.svg';
import kruzicImg from '@/assets/prijava/kruzic.png';
import zombiImg from '@/assets/prijava/zombi.png';
import zombiOciImg from '@/assets/prijava/zombi-oci-zatvorene.png';
import kruzicCekiranImg from '@/assets/prijava/kruzic-cekiran.png';

// Logika forme (validacija, slanje, greske sa servera) je sa grane "prijave";
// ovde je dodat izgled iz Figme. Greske su vezane za putanje polja iz odgovora
// servera, npr. "members.2.email".

// Prijave su zatvorene 15.11.: dugme Prijava i dalje vodi ovde, ali umesto izbora tipa prijave
// stoji poruka (server ionako odbija nove).
// Za ponovno otvaranje: false.
const APPLICATIONS_CLOSED = true;

type Page = 'choose' | 'members' | 'team' | 'individual' | 'done';
type Errors = Record<string, string>;

const TYPE_LABELS: Record<ApplicationType, string> = {
  full_team: 'Prijavljujem ceo tim',
  missing_member: 'Fali mi član',
  individual: 'Individualna prijava',
};

const TYPE_BUTTONS: { type: ApplicationType; img: string }[] = [
  { type: 'full_team', img: dugmeCeoTimImg },
  { type: 'individual', img: dugmeIndividualnaImg },
  { type: 'missing_member', img: dugmeFaliClanImg },
];

const MEMBER_TITLES = [naslovClan1Img, naslovClan2Img, naslovClan3Img, naslovClan4Img];

// Kapljice sluzi ispod slova naslova (kao na glavnom sajtu): pozicije u % slike naslova,
// velicina kapljice = jedan piksel naslova. Statične odvojene kapljice su uklonjene iz slika.
type TitleDrops = { size: { width: number; height: number }; drops: { left: number; top: number }[] };
const DROP_TIMING = [
  { duration: 5.2, delay: 0.4 },
  { duration: 6.4, delay: 2.9 },
  { duration: 4.6, delay: 1.7 },
  { duration: 7, delay: 4.1 },
  { duration: 5.8, delay: 0.9 },
  { duration: 4.9, delay: 3.4 },
  { duration: 6.7, delay: 1.2 },
  { duration: 5.5, delay: 5 },
  { duration: 6.1, delay: 2.2 },
];
const PRIJAVA_DROPS: TitleDrops = {
  size: { width: 2.105, height: 8.399 },
  drops: [
    { left: 0, top: 83.2 },
    { left: 18.95, top: 83.2 },
    { left: 37.89, top: 83.2 },
    { left: 58.95, top: 91.34 },
    { left: 80, top: 74.8 },
    { left: 98.95, top: 91.34 },
  ],
};
const CLAN_DROPS: TitleDrops = {
  size: { width: 2.332, height: 5.882 },
  drops: [
    { left: 0, top: 99.63 },
    { left: 37.32, top: 82.35 },
    { left: 67.64, top: 94.12 },
    { left: 93.29, top: 82.35 },
  ],
};
const TIP_DROPS: TitleDrops = {
  size: { width: 0.676, height: 4.333 },
  drops: [
    { left: 1.35, top: 86.67 },
    { left: 9.46, top: 73.89 },
    { left: 27.04, top: 86.67 },
    { left: 37.18, top: 73.89 },
    { left: 50.02, top: 73.89 },
    { left: 61.51, top: 78.06 },
    { left: 73, top: 78.06 },
    { left: 85.84, top: 73.89 },
    { left: 97.33, top: 78.06 },
  ],
};

// Sloj kapljica preko slike (naslov, epruveta, dugme): pozicije i velicina u % slike.
const DropLayer = ({ drops }: { drops: TitleDrops }) => (
  <span className="prijava-title-drops" aria-hidden="true">
    {drops.drops.map((drop, index) => {
      const timing = DROP_TIMING[index % DROP_TIMING.length];
      return (
        <span
          className="prijava-title-drop"
          key={index}
          style={
            {
              left: `${drop.left}%`,
              top: `${drop.top}%`,
              width: `${drops.size.width}%`,
              height: `${drops.size.height}%`,
              '--prijava-drop-duration': `${timing.duration}s`,
              '--prijava-drop-delay': `${timing.delay}s`,
            } as CSSProperties
          }
        />
      );
    })}
  </span>
);

type TitleProps = { src: string; alt: string; className: string; drops: TitleDrops };

const Title = ({ src, alt, className, drops }: TitleProps) => (
  <span className={`prijava-title ${className}`}>
    <img className="prijava-title-img" src={src} alt={alt} draggable={false} />
    <DropLayer drops={drops} />
  </span>
);

// Kapljice sa iscurelih krajeva epruveta (u % slike epruvete; piksel epruvete ~29 px slike).
const TUBE_DROPS: Record<MemberKey | 'team_name', TitleDrops> = {
  name_surname: { size: { width: 1.665, height: 5.543 }, drops: [{ left: 6.69, top: 72.19 }, { left: 13.35, top: 88.76 }] },
  team_name: { size: { width: 1.665, height: 5.543 }, drops: [{ left: 6.69, top: 72.19 }, { left: 13.35, top: 88.76 }] },
  city: { size: { width: 1.93, height: 7.719 }, drops: [{ left: 9.64, top: 92.31 }, { left: 96.47, top: 84.62 }] },
  high_school: { size: { width: 1.448, height: 5.785 }, drops: [{ left: 4.78, top: 73.16 }, { left: 97.44, top: 86.48 }] },
  grade: { size: { width: 1.961, height: 8.362 }, drops: [{ left: 15.98, top: 82.76 }, { left: 88.53, top: 96 }] },
  phone_number: { size: { width: 1.665, height: 5.522 }, drops: [{ left: 10.02, top: 96 }] },
  email: { size: { width: 1.78, height: 5.774 }, drops: [{ left: 69.41, top: 96 }] },
};

// Sluz koja visi sa dugmadi za izbor tipa prijave.
const BUTTON_DROPS: Record<ApplicationType, TitleDrops> = {
  full_team: {
    size: { width: 0.687, height: 3.821 },
    drops: [
      { left: 4.17, top: 96 },
      { left: 22.02, top: 92.05 },
      { left: 40.56, top: 88.21 },
      { left: 52.92, top: 96 },
      { left: 74.89, top: 95.9 },
      { left: 94.8, top: 92.05 },
    ],
  },
  individual: {
    size: { width: 0.754, height: 3.506 },
    drops: [
      { left: 15.09, top: 88.71 },
      { left: 33.95, top: 92.47 },
      { left: 55.07, top: 96 },
      { left: 71.67, top: 92.47 },
      { left: 86.01, top: 92.47 },
    ],
  },
  missing_member: {
    size: { width: 1.038, height: 3.449 },
    drops: [
      { left: 7.26, top: 92.82 },
      { left: 24.9, top: 89.12 },
      { left: 45.65, top: 92.82 },
      { left: 76.78, top: 96 },
    ],
  },
};

// Mehurici u tecnosti boce: polozaj (u % sirine tecnosti), brzina i kasnjenje.
const FLASK_BUBBLES = [
  { left: 10, duration: 4.4, delay: 0.2, big: true },
  { left: 22, duration: 6.1, delay: 3.1, big: false },
  { left: 36, duration: 5.3, delay: 1.1, big: false },
  { left: 49, duration: 7.2, delay: 4.6, big: true },
  { left: 61, duration: 4.9, delay: 2.4, big: false },
  { left: 74, duration: 6.6, delay: 0.7, big: true },
  { left: 86, duration: 5.7, delay: 5.3, big: false },
];

// Kucanje: slika epruvete se kratko trgne (animacija se ponovo pokrece na svaki unos).
const bump = (event: FormEvent<HTMLElement>) => {
  const img = event.currentTarget.querySelector<HTMLElement>('.prijava-tube-img');
  if (!img) return;
  img.classList.remove('prijava-bump');
  void img.offsetWidth;
  img.classList.add('prijava-bump');
};

// Boca: mirna slika, a mehurici iznad i oko nje se dizu, nestanu i pojave se ponovo (vrenje);
// kod pukle epruvete kapljice ispod pukotine padaju. Mehurici su u slici, pa se okrecu sa njom.
const FlaskImage = ({ flask }: { flask: Flask }) => (
  <span className="prijava-flask-img" aria-hidden="true">
    {FLASK_OUTER_BUBBLES[flask.kind].map((bubble, index) => (
      <img
        className="prijava-flask-mehur"
        key={index}
        src={bubble.img}
        alt=""
        draggable={false}
        style={
          {
            left: `${bubble.left}%`,
            top: `${bubble.top}%`,
            width: `${bubble.width}%`,
            height: `${bubble.height}%`,
            '--prijava-mehur-duration': `${bubble.duration}s`,
            '--prijava-mehur-delay': `${bubble.delay}s`,
            '--prijava-mehur-rise': bubble.rise,
          } as CSSProperties
        }
      />
    ))}
  </span>
);

const FlaskEffects = () => (
  <>
    <span className="prijava-flask-content prijava-flask-bubbles" aria-hidden="true">
      {FLASK_BUBBLES.map((bubble, index) => (
        <span
          className={`prijava-flask-bubble ${bubble.big ? 'prijava-flask-bubble--big' : ''}`}
          key={index}
          style={
            {
              left: `${bubble.left}%`,
              '--prijava-bubble-duration': `${bubble.duration}s`,
              '--prijava-bubble-delay': `${bubble.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  </>
);

// Epruveta za svako polje clana (slike su 4x eksport iz Figme).
const MEMBER_TUBES: Record<MemberKey, string> = {
  name_surname: epruvetaImeImg,
  city: epruvetaGradImg,
  high_school: epruvetaSkolaImg,
  grade: epruvetaRazredImg,
  phone_number: epruvetaTelefonImg,
  email: epruvetaEmailImg,
};

// Boce za duze odgovore, redom kao u Figmi (ponavljaju se ukrug).
// Slika boce (bez mehurica) je zadata u CSS-u po vrsti boce; mehurici su zasebni (FlaskImage).
type Flask = { kind: 'casa' | 'izliva' | 'pukla'; mirrored: boolean };
const FLASKS: Flask[] = [
  { kind: 'casa', mirrored: false },
  { kind: 'izliva', mirrored: false },
  { kind: 'pukla', mirrored: true },
  { kind: 'casa', mirrored: true },
  { kind: 'izliva', mirrored: true },
  { kind: 'pukla', mirrored: false },
];
const flaskAt = (index: number) => FLASKS[index % FLASKS.length];
const HEARD_FROM_FLASK: Flask = { kind: 'izliva', mirrored: false };

const emptyTeamAnswers = () =>
  Object.fromEntries(TEAM_QUESTIONS.map(({ key }) => [key, ''])) as Record<
    TeamTextKey,
    string
  >;

const emptyIndividualAnswers = () =>
  Object.fromEntries(
    INDIVIDUAL_QUESTIONS.map(({ key }) => [key, '']),
  ) as Record<IndividualTextKey, string>;

const emptyMembers = () =>
  Array.from({ length: 4 }, () => ({ ...EMPTY_MEMBER }));

const MEMBER_MAX_LENGTH: Record<MemberKey, number> = {
  name_surname: LIMITS.name_surname,
  city: LIMITS.city,
  high_school: LIMITS.high_school,
  grade: 1,
  phone_number: LIMITS.phone_number,
  email: LIMITS.email,
};

const fieldErrorMessage = (path: string): string => {
  const key = path.split('.').pop();

  switch (key) {
    case 'name_surname':
      return 'Unesi ime i prezime.';
    case 'city':
      return 'Unesi grad.';
    case 'high_school':
      return 'Unesi srednju školu.';
    case 'grade':
      return 'Izaberi razred.';
    case 'phone_number':
      return 'Unesi broj mobilnog telefona, samo cifre (npr. 0641234567).';
    case 'email':
      return 'Unesi ispravnu email adresu.';
    case 'name':
      return 'Unesi ime tima.';
    case 'missing_roles':
    case 'preferred_roles':
      return 'Izaberi bar jednu ulogu.';
    case 'heard_from':
      return 'Izaberi jednu opciju.';
    case 'rules_accepted':
      return 'Prijava može da se pošalje samo uz saglasnost sa pravilnikom.';
    default:
      return 'Ovo polje je obavezno.';
  }
};

const validateMember = (member: Member, prefix: string, errors: Errors) => {
  for (const { key } of MEMBER_FIELDS) {
    const value = member[key].trim();
    const path = `${prefix}${key}`;

    if (!value || value.length > MEMBER_MAX_LENGTH[key]) {
      errors[path] = fieldErrorMessage(path);
    } else if (key === 'email' && !EMAIL_REGEX.test(value)) {
      errors[path] = fieldErrorMessage(path);
    } else if (key === 'phone_number' && !PHONE_REGEX.test(value)) {
      errors[path] = fieldErrorMessage(path);
    }
  }
};

const validateText = (
  value: string,
  path: string,
  maxLength: number,
  errors: Errors,
) => {
  const trimmed = value.trim();

  if (!trimmed || trimmed.length > maxLength) {
    errors[path] = fieldErrorMessage(path);
  }
};

const toMemberPayload = (member: Member) => ({
  name_surname: member.name_surname.trim(),
  city: member.city.trim(),
  high_school: member.high_school.trim(),
  grade: Number(member.grade),
  phone_number: member.phone_number,
  email: member.email.trim(),
});

const trimValues = <T extends string>(values: Record<T, string>) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      (value as string).trim(),
    ]),
  ) as Record<T, string>;

// Podaci članova i uloge koje fale su na prvoj strani timske prijave.
const isMembersPageField = (path: string) =>
  path.startsWith('members.') || path === 'team.missing_roles';

const errorId = (path: string) => `${path}-error`;

// Primeri u praznim poljima (slabija ljubicasta, kao tekst u epruvetama u Figmi).
const PLACEHOLDERS: Record<MemberKey, string> = {
  name_surname: 'Pera Perić',
  city: 'Beograd',
  high_school: 'Ime srednje škole',
  grade: 'Izaberi',
  phone_number: '0641234567',
  email: 'pera.peric@gmail.com',
};

type GradeSelectProps = {
  id: string;
  value: string;
  invalid: boolean;
  describedBy?: string;
  onChange: (value: string) => void;
};

// Razred: dugme u epruveti otvara listu razreda (izgled kao ostatak forme, ne sistemski meni).
const GradeSelect = ({ id, value, invalid, describedBy, onChange }: GradeSelectProps) => {
  const listId = useId();
  const rootRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  // Klik van liste je zatvara.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const openList = () => {
    setActive(Math.max(0, GRADES.indexOf(value as (typeof GRADES)[number])));
    setOpen(true);
  };

  const choose = (grade: string) => {
    onChange(grade);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => Math.min(GRADES.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(GRADES[active]);
    } else if (event.key === 'Escape' || event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <span className="prijava-grade" ref={rootRef}>
      <button
        className={`prijava-tube-input prijava-grade-button ${value ? '' : 'prijava-grade-button--empty'}`}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        {value ? `${value}.` : PLACEHOLDERS.grade}
      </button>
      <img
        className={`prijava-select-arrow ${open ? 'prijava-select-arrow--open' : ''}`}
        src={strelicaRazredImg}
        alt=""
        draggable={false}
      />
      {open && (
        <ul className="prijava-grade-list" id={listId} role="listbox">
          {GRADES.map((grade, index) => (
            <li
              className={`prijava-grade-option ${index === active ? 'prijava-grade-option--active' : ''}`}
              id={`${listId}-${index}`}
              key={grade}
              role="option"
              aria-selected={grade === value}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(grade)}
            >
              {grade}. razred
            </li>
          ))}
        </ul>
      )}
    </span>
  );
};

const FieldError = ({ path, errors }: { path: string; errors: Errors }) =>
  errors[path] ? (
    <p className="prijava-error" id={errorId(path)} role="alert">
      {errors[path]}
    </p>
  ) : null;

type MemberFieldsProps = {
  // Bez slike naslova (naslov je iznad cele stranice); legenda ostaje za citace ekrana.
  hideTitle?: boolean;
  title: string;
  titleAlt: string;
  prefix: string;
  member: Member;
  errors: Errors;
  showZombie?: boolean;
  onChange: (key: MemberKey, value: string) => void;
};

const MemberFields = ({
  hideTitle,
  title,
  titleAlt,
  prefix,
  member,
  errors,
  showZombie,
  onChange,
}: MemberFieldsProps) => (
  <fieldset className="prijava-member">
    {hideTitle ? (
      <legend className="prijava-sr-only">{titleAlt}</legend>
    ) : (
      <legend className="prijava-title-legend">
      <Title
        src={title}
        alt={titleAlt}
        className={title === naslovPrijavaImg ? "prijava-title--prijava" : "prijava-title--clan"}
        drops={title === naslovPrijavaImg ? PRIJAVA_DROPS : CLAN_DROPS}
      />
      </legend>
    )}

    {MEMBER_FIELDS.map(({ key, label }) => {
      const path = `${prefix}${key}`;
      const invalid = !!errors[path];
      const common = {
        id: path,
        name: path,
        className: 'prijava-tube-input',
        'aria-invalid': invalid,
        'aria-describedby': invalid ? errorId(path) : undefined,
      };

      return (
        <div className="prijava-field" key={key}>
          <label className="prijava-label" htmlFor={path}>
            {label}
          </label>
          <span className={`prijava-tube prijava-tube--${key}`} onInput={bump}>
            <img className="prijava-tube-img" src={MEMBER_TUBES[key]} alt="" draggable={false} />
            <DropLayer drops={TUBE_DROPS[key]} />
            {key === 'grade' ? (
              <GradeSelect
                id={path}
                value={member.grade}
                invalid={invalid}
                describedBy={invalid ? errorId(path) : undefined}
                onChange={(value) => onChange(key, value)}
              />
            ) : key === 'phone_number' ? (
              <input
                {...common}
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder={PLACEHOLDERS.phone_number}
                maxLength={MEMBER_MAX_LENGTH.phone_number}
                value={member.phone_number}
                onChange={(event) =>
                  onChange(
                    key,
                    event.target.value
                      .replace(/\D/g, '')
                      .slice(0, MEMBER_MAX_LENGTH.phone_number),
                  )
                }
              />
            ) : (
              <input
                {...common}
                type={key === 'email' ? 'email' : 'text'}
                autoComplete={
                  key === 'email'
                    ? 'email'
                    : key === 'name_surname'
                      ? 'name'
                      : 'off'
                }
                placeholder={PLACEHOLDERS[key]}
                maxLength={MEMBER_MAX_LENGTH[key]}
                value={member[key]}
                onChange={(event) => onChange(key, event.target.value)}
              />
            )}
          </span>
          <FieldError path={path} errors={errors} />
        </div>
      );
    })}

    {showZombie && <Zombie className="prijava-zombie prijava-zombie--member" />}
  </fieldset>
);

// Zombi miruje; preko njega zombi povremeno trepne (slojevi iz zombi-slojevi.ase).
const Zombie = ({ className }: { className: string }) => (
  <span className={className} aria-hidden="true">
    <img src={zombiImg} alt="" className="prijava-zombie-img" draggable={false} />
    <img src={zombiOciImg} alt="" className="prijava-zombie-sloj prijava-zombie-sloj--oci" draggable={false} />
  </span>
);

// Izbor (uloge, "kako ste saznali", pravilnik): kruzic, a izabran je znak radijacije.
type ChoiceProps = {
  type: 'checkbox' | 'radio';
  name: string;
  checked: boolean;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
  onChange: (checked: boolean) => void;
  children: ReactNode;
};

const Choice = ({ type, name, checked, invalid, describedBy, className, onChange, children }: ChoiceProps) => (
  <label className={`prijava-choice ${className ?? ''}`}>
    <input
      className="prijava-choice-input"
      type={type}
      name={name}
      checked={checked}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      onChange={(event) => onChange(event.target.checked)}
    />
    <img
      className={`prijava-choice-icon ${checked ? 'prijava-choice-icon--checked' : ''}`}
      key={checked ? 'da' : 'ne'}
      src={checked ? kruzicCekiranImg : kruzicImg}
      alt=""
      draggable={false}
    />
    <span className="prijava-choice-text">{children}</span>
  </label>
);

type RoleFieldsProps = {
  legend: string;
  titleImg?: string;
  // Samo jedna uloga (radio); payload je i dalje niz, sa jednom ulogom.
  single?: boolean;
  // Kratak naslov kao kod polja (npr. "Domen"), uloge jedna ispod druge.
  shortLabel?: string;
  path: string;
  value: Role[];
  errors: Errors;
  onChange: (roles: Role[]) => void;
};

const RoleFields = ({
  legend,
  titleImg,
  single,
  shortLabel,
  path,
  value,
  errors,
  onChange,
}: RoleFieldsProps) => {
  const invalid = !!errors[path];

  return (
    <fieldset
      className={`prijava-roles ${shortLabel ? 'prijava-roles--compact' : ''}`}
      aria-describedby={invalid ? errorId(path) : undefined}
    >
      <legend className="prijava-title-legend">
        {titleImg ? (
          <Title src={titleImg} alt={legend} className="prijava-title--tip" drops={TIP_DROPS} />
        ) : shortLabel ? (
          <span className="prijava-label">
            {shortLabel}
            <span className="prijava-sr-only">: {legend}</span>
          </span>
        ) : (
          <span className="prijava-label prijava-roles-question">{legend}</span>
        )}
      </legend>
      <div className="prijava-roles-list">
        {ROLE_OPTIONS.map((role, index) => (
          <Choice
            key={role.value}
            type={single ? 'radio' : 'checkbox'}
            name={path}
            invalid={index === 0 && invalid}
            checked={value.includes(role.value)}
            className="prijava-choice--role"
            onChange={(checked) =>
              onChange(
                single
                  ? [role.value]
                  : checked
                    ? [...value, role.value]
                    : value.filter((item) => item !== role.value),
              )
            }
          >
            {role.label}
          </Choice>
        ))}
      </div>
      <FieldError path={path} errors={errors} />
    </fieldset>
  );
};

type HeardFromFieldsProps = {
  legend: string;
  // Na desktopu su pitanja cik-cak: tekst levo i boca desno, ili obrnuto (alt).
  alt?: boolean;
  path: string;
  value: HeardFrom | '';
  errors: Errors;
  onChange: (value: HeardFrom) => void;
};

const HeardFromFields = ({
  legend,
  alt,
  path,
  value,
  errors,
  onChange,
}: HeardFromFieldsProps) => {
  const invalid = !!errors[path];

  return (
    <fieldset className={`prijava-question ${alt ? 'prijava-question--alt' : ''}`} aria-describedby={invalid ? errorId(path) : undefined}>
      <legend className="prijava-label prijava-question-label">{legend}</legend>
      <span className={flaskClass(HEARD_FROM_FLASK)}>
        <FlaskImage flask={HEARD_FROM_FLASK} />
        <FlaskEffects />
        <span className="prijava-flask-content prijava-heard-list">
          {HEARD_FROM_OPTIONS.map((option, index) => (
            <Choice
              key={option.value}
              type="radio"
              name={path}
              invalid={index === 0 && invalid}
              checked={value === option.value}
              className="prijava-choice--heard"
              onChange={() => onChange(option.value)}
            >
              {option.label}
            </Choice>
          ))}
        </span>
      </span>
      <FieldError path={path} errors={errors} />
    </fieldset>
  );
};

const flaskClass = (flask: Flask) =>
  `prijava-flask prijava-flask--${flask.kind} ${flask.mirrored ? 'prijava-flask--mirrored' : ''}`;

type LongAnswerProps = {
  path: string;
  alt?: boolean;
  label: string;
  value: string;
  flask: Flask;
  errors: Errors;
  onChange: (value: string) => void;
};

const LongAnswer = ({
  path,
  alt,
  label,
  value,
  flask,
  errors,
  onChange,
}: LongAnswerProps) => {
  const invalid = !!errors[path];

  return (
    <div className={`prijava-question ${alt ? 'prijava-question--alt' : ''}`}>
      <label className="prijava-label prijava-question-label" htmlFor={path}>
        {label}
      </label>
      <span className={flaskClass(flask)}>
        <FlaskImage flask={flask} />
        <FlaskEffects />
        <textarea
          className="prijava-flask-content prijava-flask-textarea"
          id={path}
          name={path}
          placeholder="Upiši odgovor..."
          maxLength={LIMITS.answer}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId(path) : undefined}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </span>
      <FieldError path={path} errors={errors} />
    </div>
  );
};

type RulesFieldProps = {
  label: string;
  checked: boolean;
  errors: Errors;
  onChange: (checked: boolean) => void;
};

const RulesField = ({ label, checked, errors, onChange }: RulesFieldProps) => {
  const path = 'rules_accepted';
  const invalid = !!errors[path];

  return (
    <div className="prijava-rules">
      <Choice
        type="checkbox"
        name={path}
        checked={checked}
        invalid={invalid}
        describedBy={invalid ? errorId(path) : undefined}
        className="prijava-choice--rules"
        onChange={onChange}
      >
        {label}{' '}
        <a className="prijava-link" href="#/pravilnik" target="_blank" rel="noreferrer">
          (pravilnik takmičenja)
        </a>
      </Choice>
      <FieldError path={path} errors={errors} />
    </div>
  );
};

const Prijava = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const [page, setPage] = useState<Page>('choose');
  const [type, setType] = useState<ApplicationType | null>(null);

  const [members, setMembers] = useState<Member[]>(emptyMembers);
  const [hasFourthMember, setHasFourthMember] = useState(false);
  // "Fali mi član": tim od 2 (fali treći) ili od 3 člana (fali četvrti).
  const [hasThirdMember, setHasThirdMember] = useState(false);
  const [missingRoles, setMissingRoles] = useState<Role[]>([]);
  const [teamName, setTeamName] = useState('');
  const [teamAnswers, setTeamAnswers] = useState(emptyTeamAnswers);
  const [teamHeardFrom, setTeamHeardFrom] = useState<HeardFrom | ''>('');

  const [participant, setParticipant] = useState<Member>({ ...EMPTY_MEMBER });
  const [preferredRoles, setPreferredRoles] = useState<Role[]>([]);
  const [individualAnswers, setIndividualAnswers] = useState(
    emptyIndividualAnswers,
  );
  const [individualHeardFrom, setIndividualHeardFrom] = useState<
    HeardFrom | ''
  >('');

  const [rulesAccepted, setRulesAccepted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [focusRequest, setFocusRequest] = useState(0);

  const isTeam = type === 'full_team' || type === 'missing_member';
  const memberCount =
    type === 'full_team'
      ? hasFourthMember ? 4 : 3
      : type === 'missing_member'
        ? hasThirdMember ? 3 : 2
        : 3;

  // Timska prijava: jedna stranica po clanu (kao u Figmi), a kod "fali mi clan"
  // posle clanova ide stranica za tip clana koji fali (treci ili cetvrti).
  const [memberStep, setMemberStep] = useState(0);
  const stepCount = memberCount + (type === 'missing_member' ? 1 : 0);
  const isRolesStep = type === 'missing_member' && memberStep === memberCount;
  const isLastMemberStep = memberStep >= stepCount - 1;

  // Posle validacije fokusira prvo neispravno polje (i na drugoj strani).
  useEffect(() => {
    if (!focusRequest) return;

    const firstInvalid = formRef.current?.querySelector<HTMLElement>(
      '[aria-invalid="true"]',
    );

    firstInvalid?.focus();
    firstInvalid?.scrollIntoView({ block: 'center' });
  }, [focusRequest]);

  const goTo = (nextPage: Page) => {
    setPage(nextPage);
    setFormError('');
    window.scrollTo({ top: 0 });
  };

  const showErrors = (nextErrors: Errors) => {
    setErrors(nextErrors);
    setFocusRequest((request) => request + 1);
  };

  const clearError = (path: string) => {
    setErrors((current) => {
      if (!(path in current)) return current;
      const next = { ...current };
      delete next[path];
      return next;
    });
  };

  const chooseType = (nextType: ApplicationType) => {
    setType(nextType);
    setErrors({});
    setMemberStep(0);
    setFormStep(0);
    goTo(nextType === 'individual' ? 'individual' : 'members');
  };

  // Stranica clanova na kojoj je polje (npr. "members.2.email" je 3. clan).
  const stepForField = (path: string) => {
    if (path === 'team.missing_roles') return memberCount;
    const match = /^members\.(\d)\./.exec(path);
    return match ? Number(match[1]) : 0;
  };

  // Pitanja su po stranicama (tim i individualna): prva stranica (ime tima / osnovni
  // podaci i domen), pa po jedno pitanje, pa "kako ste saznali" sa pravilnikom i slanjem.
  const [formStep, setFormStep] = useState(0);
  const questions: { key: string; label: string }[] = isTeam ? TEAM_QUESTIONS : INDIVIDUAL_QUESTIONS;
  const QUESTIONS_PER_STEP = 3;
  const questionSteps = Math.ceil(questions.length / QUESTIONS_PER_STEP);
  const lastFormStep = questionSteps + 1;

  const formStepForField = (path: string) => {
    if (path === 'team.name' || path.startsWith('participant.') || path === 'answers.preferred_roles') return 0;
    const index = questions.findIndex(({ key }) => path === `team.${key}` || path === `answers.${key}`);
    return index >= 0 ? 1 + Math.floor(index / QUESTIONS_PER_STEP) : lastFormStep;
  };

  const goToFormStep = (step: number) => {
    setFormStep(step);
    setPage(isTeam ? 'team' : 'individual');
    window.scrollTo({ top: 0 });
  };

  const goToMemberStep = (step: number) => {
    setMemberStep(step);
    setPage('members');
    window.scrollTo({ top: 0 });
  };

  const validateMemberStep = (step: number) => {
    const nextErrors: Errors = {};

    if (type === 'missing_member' && step === memberCount) {
      if (missingRoles.length === 0) {
        nextErrors['team.missing_roles'] = fieldErrorMessage('team.missing_roles');
      }
    } else {
      validateMember(members[step], `members.${step}.`, nextErrors);
    }

    return nextErrors;
  };

  const updateMember = (index: number, key: MemberKey, value: string) => {
    setMembers((current) =>
      current.map((member, i) =>
        i === index ? { ...member, [key]: value } : member,
      ),
    );
    clearError(`members.${index}.${key}`);
  };

  const updateParticipant = (key: MemberKey, value: string) => {
    setParticipant((current) => ({ ...current, [key]: value }));
    clearError(`participant.${key}`);
  };

  const validateMembersPage = () => {
    const nextErrors: Errors = {};

    for (let index = 0; index < memberCount; index++) {
      validateMember(members[index], `members.${index}.`, nextErrors);
    }

    if (type === 'missing_member' && missingRoles.length === 0) {
      nextErrors['team.missing_roles'] =
        fieldErrorMessage('team.missing_roles');
    }

    return nextErrors;
  };

  const validateTeamPage = () => {
    const nextErrors: Errors = {};

    validateText(teamName, 'team.name', LIMITS.team_name, nextErrors);

    for (const { key } of TEAM_QUESTIONS) {
      validateText(teamAnswers[key], `team.${key}`, LIMITS.answer, nextErrors);
    }

    if (!teamHeardFrom) {
      nextErrors['team.heard_from'] = fieldErrorMessage('team.heard_from');
    }

    if (!rulesAccepted) {
      nextErrors.rules_accepted = fieldErrorMessage('rules_accepted');
    }

    return nextErrors;
  };

  const validateIndividualPage = () => {
    const nextErrors: Errors = {};

    validateMember(participant, 'participant.', nextErrors);

    if (preferredRoles.length === 0) {
      nextErrors['answers.preferred_roles'] = fieldErrorMessage(
        'answers.preferred_roles',
      );
    }

    for (const { key } of INDIVIDUAL_QUESTIONS) {
      validateText(
        individualAnswers[key],
        `answers.${key}`,
        LIMITS.answer,
        nextErrors,
      );
    }

    if (!individualHeardFrom) {
      nextErrors['answers.heard_from'] =
        fieldErrorMessage('answers.heard_from');
    }

    if (!rulesAccepted) {
      nextErrors.rules_accepted = fieldErrorMessage('rules_accepted');
    }

    return nextErrors;
  };

  const buildPayload = (): ApplicationPayload | null => {
    if (!type) return null;

    if (type === 'individual') {
      return {
        type,
        rules_accepted: true,
        participant: toMemberPayload(participant),
        answers: {
          ...trimValues(individualAnswers),
          preferred_roles: preferredRoles,
          heard_from: individualHeardFrom as HeardFrom,
        },
      };
    }

    return {
      type,
      rules_accepted: true,
      team: {
        name: teamName.trim(),
        ...trimValues(teamAnswers),
        heard_from: teamHeardFrom as HeardFrom,
        ...(type === 'missing_member' ? { missing_roles: missingRoles } : {}),
      },
      members: members.slice(0, memberCount).map(toMemberPayload),
    };
  };

  const resetForm = () => {
    setType(null);
    setMembers(emptyMembers());
    setHasFourthMember(false);
    setHasThirdMember(false);
    setMissingRoles([]);
    setTeamName('');
    setTeamAnswers(emptyTeamAnswers());
    setTeamHeardFrom('');
    setParticipant({ ...EMPTY_MEMBER });
    setPreferredRoles([]);
    setIndividualAnswers(emptyIndividualAnswers());
    setIndividualHeardFrom('');
    setRulesAccepted(false);
    setErrors({});
  };

  const submit = async () => {
    if (submitting) return;

    const payload = buildPayload();
    if (!payload) return;

    setSubmitting(true);
    setFormError('');

    const result = await submitApplication(payload);

    setSubmitting(false);

    if (result.ok) {
      resetForm();
      goTo('done');
      return;
    }

    if (!result.field) {
      setFormError(result.message);
      return;
    }

    const { field } = result;

    if (isTeam && isMembersPageField(field)) {
      goToMemberStep(stepForField(field));
    }

    if (!(isTeam && isMembersPageField(field))) {
      goToFormStep(formStepForField(field));
    }

    showErrors({ [field]: result.message || fieldErrorMessage(field) });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    if (page === 'members') {
      const nextErrors = validateMemberStep(memberStep);

      if (Object.keys(nextErrors).length) {
        showErrors(nextErrors);
        return;
      }

      setErrors({});
      if (isLastMemberStep) {
        goToFormStep(0);
      } else {
        goToMemberStep(memberStep + 1);
      }
      return;
    }

    if (page === 'team' || page === 'individual') {
      const isLast = formStep === lastFormStep;
      const allErrors = page === 'team' ? validateTeamPage() : validateIndividualPage();

      // Na poslednjoj stranici se proveravaju i clanovi (stara greska, npr. duplikat).
      if (isLast && page === 'team') {
        const memberErrors = validateMembersPage();
        const memberField = Object.keys(memberErrors).find(isMembersPageField);
        if (memberField) {
          goToMemberStep(stepForField(memberField));
          showErrors(memberErrors);
          return;
        }
      }

      // Proveravaju se polja do trenutne stranice; otvara se prva stranica sa greskom.
      const nextErrors = Object.fromEntries(
        Object.entries(allErrors).filter(([path]) => formStepForField(path) <= formStep),
      );

      if (Object.keys(nextErrors).length) {
        const firstStep = Math.min(...Object.keys(nextErrors).map(formStepForField));
        if (firstStep !== formStep) goToFormStep(firstStep);
        showErrors(nextErrors);
        return;
      }

      setErrors({});
      if (!isLast) {
        goToFormStep(formStep + 1);
        return;
      }

      void submit();
    }
  };

  const rulesLabel = isTeam
    ? 'Saglasni smo da smo pročitali i da smo upoznati sa pravilnikom takmičenja.'
    : 'Saglasan/a sam da sam pročitao/la i da sam upoznat/a sa pravilnikom takmičenja.';

  return (
    <section id="prijava" className="prijava">
      <div className="prijava-page">
        {(page === 'choose' || page === 'done') && (
          <h1 className="prijava-heading">
            <Title src={naslovPrijavaImg} alt="Prijava" className="prijava-title--prijava" drops={PRIJAVA_DROPS} />
          </h1>
        )}

        {page === 'choose' && APPLICATIONS_CLOSED && (
          <div className="prijava-closed prijava-enter" role="status">
            <h2 className="prijava-done-title">Zatvorene su prijave</h2>
            <div className="prijava-note">
              <Zombie className="prijava-zombie" />
              <p className="prijava-note-text">Hvala vam na prijavama!</p>
            </div>
            <a className="prijava-button" href="#/">
              Nazad na početnu
            </a>
          </div>
        )}

        {page === 'choose' && !APPLICATIONS_CLOSED && (
          <div className="prijava-choose prijava-enter">
            <h2 className="prijava-sr-only">Izaberi tip prijave</h2>
            <div className="prijava-type-buttons">
              {TYPE_BUTTONS.map((option) => (
                <button
                  className={`prijava-type-button prijava-type-button--${option.type}`}
                  type="button"
                  key={option.type}
                  onClick={() => chooseType(option.type)}
                >
                  <img src={option.img} alt={TYPE_LABELS[option.type]} draggable={false} />
                  <DropLayer drops={BUTTON_DROPS[option.type]} />
                </button>
              ))}
            </div>
            <div className="prijava-note">
              <Zombie className="prijava-zombie" />
              <p className="prijava-note-text">{CAPTAIN_NOTE}</p>
            </div>
          </div>
        )}

        {page === 'done' && (
          <div className="prijava-done" role="status">
            <h2 className="prijava-done-title">Prijava je poslata!</h2>
            <a className="prijava-button" href="#/">
              Nazad na početnu
            </a>
          </div>
        )}

        {page !== 'choose' && page !== 'done' && type && (
          <form
            className="prijava-form prijava-enter"
            key={`${page}-${memberStep}-${formStep}`}
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
          >
            <h1 className="prijava-sr-only">Prijava: {TYPE_LABELS[type]}</h1>

            {page === 'members' && (
              <>
                {!isRolesStep && (
                  <MemberFields
                    key={memberStep}
                    title={MEMBER_TITLES[memberStep]}
                    titleAlt={memberStep === 0 ? '1. član (kapiten)' : `${memberStep + 1}. član`}
                    prefix={`members.${memberStep}.`}
                    member={members[memberStep]}
                    errors={errors}
                    showZombie={memberStep === 0}
                    onChange={(key, value) => updateMember(memberStep, key, value)}
                  />
                )}

                {/* Na stranici treceg clana: da li tim ima i cetvrtog (onda ide jos jedna stranica). */}
                {type === 'full_team' && memberStep === 2 && (
                  <Choice
                    type="checkbox"
                    name="has_fourth_member"
                    checked={hasFourthMember}
                    className="prijava-choice--fourth"
                    onChange={(checked) => {
                      setHasFourthMember(checked);
                      if (!checked) {
                        for (const { key } of MEMBER_FIELDS) {
                          clearError(`members.3.${key}`);
                        }
                      }
                    }}
                  >
                    Imamo i četvrtog člana
                  </Choice>
                )}

                {/* "Fali mi član", stranica drugog clana: da li tim ima i treceg (onda fali cetvrti). */}
                {type === 'missing_member' && memberStep === 1 && (
                  <Choice
                    type="checkbox"
                    name="has_third_member"
                    checked={hasThirdMember}
                    className="prijava-choice--fourth"
                    onChange={(checked) => {
                      setHasThirdMember(checked);
                      if (!checked) {
                        for (const { key } of MEMBER_FIELDS) {
                          clearError(`members.2.${key}`);
                        }
                      }
                    }}
                  >
                    Imamo i trećeg člana
                  </Choice>
                )}

                {isRolesStep && (
                  <RoleFields
                    legend={`Tip ${memberCount === 2 ? 'trećeg' : 'četvrtog'} člana koji vam fali`}
                    // Za "tip treceg" jos nema pixel naslova, pa ide obican tekst.
                    titleImg={memberCount === 3 ? naslovTipCetvrtogImg : undefined}
                    single
                    path="team.missing_roles"
                    value={missingRoles}
                    errors={errors}
                    onChange={(roles) => {
                      setMissingRoles(roles);
                      clearError('team.missing_roles');
                    }}
                  />
                )}

                <div className="prijava-actions">
                  <button
                    className="prijava-button prijava-button--back"
                    type="button"
                    onClick={() => (memberStep > 0 ? goToMemberStep(memberStep - 1) : goTo('choose'))}
                  >
                    Nazad
                  </button>
                  <button className="prijava-button" type="submit">
                    Dalje
                  </button>
                </div>
              </>
            )}

            {page === 'team' && formStep === 0 && (
              <>
                <Title src={naslovPrijavaImg} alt="" className="prijava-title--prijava" drops={PRIJAVA_DROPS} />
                <div className="prijava-field">
                  <label className="prijava-label prijava-roles-question" htmlFor="team.name">
                    Ime tima
                  </label>
                  <span className="prijava-tube prijava-tube--team_name" onInput={bump}>
                    <img className="prijava-tube-img" src={epruvetaImeImg} alt="" draggable={false} />
                    <DropLayer drops={TUBE_DROPS.team_name} />
                    <input
                      className="prijava-tube-input"
                      id="team.name"
                      name="team.name"
                      type="text"
                      placeholder="Ime vašeg tima"
                      maxLength={LIMITS.team_name}
                      aria-invalid={!!errors['team.name']}
                      aria-describedby={errors['team.name'] ? errorId('team.name') : undefined}
                      value={teamName}
                      onChange={(event) => {
                        setTeamName(event.target.value);
                        clearError('team.name');
                      }}
                    />
                  </span>
                  <FieldError path="team.name" errors={errors} />
                </div>
              </>
            )}

            {page === 'individual' && formStep === 0 && (
              <>
                <Title src={naslovPrijavaImg} alt="" className="prijava-title--prijava" drops={PRIJAVA_DROPS} />
                <div className="prijava-basic">
                <MemberFields
                  hideTitle
                  title={naslovPrijavaImg}
                  titleAlt="Osnovne informacije"
                  prefix="participant."
                  member={participant}
                  errors={errors}
                  showZombie
                  onChange={updateParticipant}
                />
                <RoleFields
                  legend="U kom domenu želiš da se priključiš timu?"
                  shortLabel="Domen"
                  single
                  path="answers.preferred_roles"
                  value={preferredRoles}
                  errors={errors}
                  onChange={(roles) => {
                    setPreferredRoles(roles);
                    clearError('answers.preferred_roles');
                  }}
                />
                </div>
              </>
            )}

            {/* Pitanja po 3 na stranici. */}
            {formStep >= 1 && formStep < lastFormStep && (
              <>
                <p className="prijava-step">
                  {(() => {
                    const first = (formStep - 1) * QUESTIONS_PER_STEP + 1;
                    const last = Math.min(formStep * QUESTIONS_PER_STEP, questions.length);
                    return first === last
                      ? `Pitanje ${first} od ${questions.length}`
                      : `Pitanja ${first}–${last} od ${questions.length}`;
                  })()}
                </p>
                <div className="prijava-questions">
                {questions
                  .slice((formStep - 1) * QUESTIONS_PER_STEP, formStep * QUESTIONS_PER_STEP)
                  .map(({ key, label }, offset) => {
                    const index = (formStep - 1) * QUESTIONS_PER_STEP + offset;
                    return page === 'team' ? (
                      <LongAnswer
                        key={key}
                        path={`team.${key}`}
                        label={label}
                        alt={offset % 2 === 1}
                        flask={index === TEAM_QUESTIONS.length - 1 ? FLASKS[0] : flaskAt(index)}
                        value={teamAnswers[key as TeamTextKey]}
                        errors={errors}
                        onChange={(value) => {
                          setTeamAnswers((current) => ({ ...current, [key]: value }));
                          clearError(`team.${key}`);
                        }}
                      />
                    ) : (
                      <LongAnswer
                        key={key}
                        path={`answers.${key}`}
                        label={label}
                        alt={offset % 2 === 1}
                        flask={flaskAt(index)}
                        value={individualAnswers[key as IndividualTextKey]}
                        errors={errors}
                        onChange={(value) => {
                          setIndividualAnswers((current) => ({ ...current, [key]: value }));
                          clearError(`answers.${key}`);
                        }}
                      />
                    );
                  })}
                </div>
              </>
            )}

            {formStep === lastFormStep && (
              <>
                {page === 'team' ? (
                  <HeardFromFields
                    legend="Kako ste saznali za Hakaton za srednjoškolce?"
                    path="team.heard_from"
                    value={teamHeardFrom}
                    errors={errors}
                    onChange={(value) => {
                      setTeamHeardFrom(value);
                      clearError('team.heard_from');
                    }}
                  />
                ) : (
                  <HeardFromFields
                    legend="Kako si saznao/la za Hakaton za srednjoškolce?"
                    path="answers.heard_from"
                    value={individualHeardFrom}
                    errors={errors}
                    onChange={(value) => {
                      setIndividualHeardFrom(value);
                      clearError('answers.heard_from');
                    }}
                  />
                )}

                <RulesField
                  label={rulesLabel}
                  checked={rulesAccepted}
                  errors={errors}
                  onChange={(checked) => {
                    setRulesAccepted(checked);
                    clearError('rules_accepted');
                  }}
                />

                {formError && (
                  <p className="prijava-error prijava-error--form" role="alert">
                    {formError}
                  </p>
                )}
              </>
            )}

            {(page === 'team' || page === 'individual') && (
              <div className="prijava-actions">
                <button
                  className="prijava-button prijava-button--back"
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    formStep > 0
                      ? goToFormStep(formStep - 1)
                      : page === 'team'
                        ? goToMemberStep(stepCount - 1)
                        : goTo('choose')
                  }
                >
                  Nazad
                </button>
                <button className="prijava-button" type="submit" disabled={submitting}>
                  {formStep < lastFormStep ? 'Dalje' : submitting ? 'Slanje...' : 'Pošalji prijavu'}
                </button>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
};

export default Prijava;

