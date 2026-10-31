// Tekstovi i opcije po Excelu "Koncept prijave - HZS 9.0".
// Vrednosti (role, heard_from) moraju da se poklapaju sa edge funkcijom
// hzs-submit-application (Supabase projekat je zajednicki sa S2S-om).

export type ApplicationType = 'full_team' | 'missing_member' | 'individual';
export type Role = 'frontend' | 'backend' | 'full_stack' | 'dizajn';
export type HeardFrom =
  'drustvene_mreze' | 'prijatelj' | 'profesor' | 'televizija' | 'portal';

export type MemberKey =
  'name_surname' | 'city' | 'high_school' | 'grade' | 'phone_number' | 'email';

export type Member = Record<MemberKey, string>;

export type TeamTextKey =
  | 'shared_experience'
  | 'technologies'
  | 'goals'
  | 'conflict_handling'
  | 'time_priority'
  | 'plan_b'
  | 'future_growth';

export type IndividualTextKey =
  | 'expected_skills'
  | 'technologies'
  | 'preferred_team'
  | 'three_hours_left'
  | 'energy_plan'
  | 'hackathon_experience';

export const EMPTY_MEMBER: Member = {
  name_surname: '',
  city: '',
  high_school: '',
  grade: '',
  phone_number: '',
  email: '',
};

// Iste granice kao u edge funkciji.
export const LIMITS = {
  name_surname: 160,
  city: 100,
  high_school: 200,
  email: 254,
  phone_number: 10,
  team_name: 100,
  answer: 5000,
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
// Mobilni broj u domaćem formatu, 9 ili 10 cifara (06x...).
export const PHONE_REGEX = /^06\d{7,8}$/;

export const TYPE_OPTIONS: ApplicationType[] = [
  'full_team',
  'missing_member',
  'individual',
];

export const GRADES = ['1', '2', '3', '4'] as const;

export const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'full_stack', label: 'Full stack' },
  { value: 'dizajn', label: 'Dizajn' },
];

export const HEARD_FROM_OPTIONS: { value: HeardFrom; label: string }[] = [
  { value: 'drustvene_mreze', label: 'Preko društvenih mreža' },
  { value: 'prijatelj', label: 'Preko prijatelja' },
  { value: 'profesor', label: 'Preko profesora' },
  { value: 'televizija', label: 'Preko televizije' },
  { value: 'portal', label: 'Preko portala' },
];

export const TEAM_QUESTIONS: { key: TeamTextKey; label: string }[] = [
  {
    key: 'shared_experience',
    label:
      'Opišite neko vaše zajedničko iskustvo kao tim? Kako ste se snašli, da li ste nailazili na probleme?',
  },
  {
    key: 'technologies',
    label:
      'Koje programske jezike, framework-e, tehnologije i razvojne alate najbolje poznajete? Gde ste ih koristili? Koje tehnologije biste primenili na hakatonu?',
  },
  {
    key: 'goals',
    label:
      'Šta želite da postignete na hakatonu? Kako ćete znati da ste uspeli, osim osvajanjem nagrade?',
  },
  {
    key: 'conflict_handling',
    label: 'Šta biste uradili ukoliko dođe do konflikta među članovima tima?',
  },
  {
    key: 'time_priority',
    label:
      'Kako biste postupili ako shvatite da nećete stići da završite sve što ste planirali? Šta bi imalo prioritet?',
  },
  {
    key: 'plan_b',
    label:
      'Ukoliko se dogodi da vaš prvobitni plan u izradi rešenja ne funkcioniše, kako ćete pristupiti daljem radu?',
  },
  {
    key: 'future_growth',
    label:
      'Kako mislite da će učešće na ovom hakatonu doprineti vašem budućem razvoju?',
  },
];

export const INDIVIDUAL_QUESTIONS: { key: IndividualTextKey; label: string }[] =
  [
    {
      key: 'expected_skills',
      label:
        'Koje veštine, znanje i iskustva očekuješ da ćeš steći na takmičenju?',
    },
    {
      key: 'technologies',
      label:
        'Koje programske jezike, framework-e, tehnologije i razvojne alate najbolje poznaješ? Gde si ih koristio/la? Koje tehnologije bi primenio/la na hakatonu?',
    },
    {
      key: 'preferred_team',
      label:
        'U kakvom timu bi voleo/la da radiš? Šta očekuješ od svojih članova tima tokom rada na hakatonu?',
    },
    {
      key: 'three_hours_left',
      label:
        'Do kraja hakatona je ostalo 3 sata, a otkriješ da ključni deo projekta ne radi. Šta radiš prvo i kako organizuješ tim?',
    },
    {
      key: 'energy_plan',
      label:
        'Hakaton traje 24 sata uz malo sna. Kako planiraš da održiš koncentraciju i energiju?',
    },
    {
      key: 'hackathon_experience',
      label:
        'Da li si učestvovao/la već na hakatonu? Ukoliko jesi, opiši nam svoje iskustvo. Ukoliko nisi, kako zamišljaš taj proces od 24h?',
    },
  ];

export const CAPTAIN_NOTE =
  'Prvi prijavljeni član biće smatran kapitenom tima i očekivaće se od njega da bude ažuran i odgovara na sve mejlove i dodatne informacije o takmičenju.';

export const INDIVIDUAL_NOTE =
  'Napomena: Ukoliko ne bude dovoljan broj prijava pojedinaca, timovi neće biti formirani od individualnih prijava. U tom slučaju, na hakatonu će učestvovati samo već oformljeni timovi. Hvala na razumevanju!';

export const MEMBER_FIELDS: { key: MemberKey; label: string }[] = [
  { key: 'name_surname', label: 'Ime i prezime' },
  { key: 'city', label: 'Grad' },
  { key: 'high_school', label: 'Srednja škola' },
  { key: 'grade', label: 'Razred' },
  { key: 'phone_number', label: 'Broj telefona' },
  { key: 'email', label: 'Email' },
];
