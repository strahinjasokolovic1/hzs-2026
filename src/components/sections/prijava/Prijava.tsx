import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CAPTAIN_NOTE,
  EMAIL_REGEX,
  EMPTY_MEMBER,
  GRADES,
  HEARD_FROM_OPTIONS,
  INDIVIDUAL_NOTE,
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

// Forma je za sada bez dizajna (obični HTML elementi). Greške su vezane
// za putanje polja iz odgovora servera, npr. "members.2.email".

type Page = 'choose' | 'members' | 'team' | 'individual' | 'done';
type Errors = Record<string, string>;

const TYPE_LABELS: Record<ApplicationType, string> = {
  full_team: 'Prijavljujem ceo tim',
  missing_member: 'Fali mi član',
  individual: 'Individualna prijava',
};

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
      return 'Unesi ispravnu imejl adresu.';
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

const FieldError = ({ path, errors }: { path: string; errors: Errors }) =>
  errors[path] ? (
    <p id={errorId(path)} role="alert">
      {errors[path]}
    </p>
  ) : null;

type MemberFieldsProps = {
  legend: string;
  prefix: string;
  member: Member;
  errors: Errors;
  onChange: (key: MemberKey, value: string) => void;
};

const MemberFields = ({
  legend,
  prefix,
  member,
  errors,
  onChange,
}: MemberFieldsProps) => (
  <fieldset>
    <legend>{legend}</legend>

    {MEMBER_FIELDS.map(({ key, label }) => {
      const path = `${prefix}${key}`;
      const invalid = !!errors[path];
      const common = {
        id: path,
        name: path,
        'aria-invalid': invalid,
        'aria-describedby': invalid ? errorId(path) : undefined,
      };

      return (
        <p key={key}>
          <label htmlFor={path}>{label}</label>
          <br />
          {key === 'grade' ? (
            <select
              {...common}
              value={member.grade}
              onChange={(event) => onChange(key, event.target.value)}
            >
              <option value="" disabled>
                Izaberi razred
              </option>
              {GRADES.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}. razred
                </option>
              ))}
            </select>
          ) : key === 'phone_number' ? (
            <input
              {...common}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="0641234567"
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
              maxLength={MEMBER_MAX_LENGTH[key]}
              value={member[key]}
              onChange={(event) => onChange(key, event.target.value)}
            />
          )}
          <FieldError path={path} errors={errors} />
        </p>
      );
    })}
  </fieldset>
);

type RoleFieldsProps = {
  legend: string;
  path: string;
  value: Role[];
  errors: Errors;
  onChange: (roles: Role[]) => void;
};

const RoleFields = ({
  legend,
  path,
  value,
  errors,
  onChange,
}: RoleFieldsProps) => {
  const invalid = !!errors[path];

  return (
    <fieldset aria-describedby={invalid ? errorId(path) : undefined}>
      <legend>{legend}</legend>
      {ROLE_OPTIONS.map((role, index) => (
        <label key={role.value}>
          <input
            type="checkbox"
            name={path}
            value={role.value}
            aria-invalid={index === 0 && invalid}
            checked={value.includes(role.value)}
            onChange={(event) =>
              onChange(
                event.target.checked
                  ? [...value, role.value]
                  : value.filter((item) => item !== role.value),
              )
            }
          />{' '}
          {role.label}
          <br />
        </label>
      ))}
      <FieldError path={path} errors={errors} />
    </fieldset>
  );
};

type HeardFromFieldsProps = {
  legend: string;
  path: string;
  value: HeardFrom | '';
  errors: Errors;
  onChange: (value: HeardFrom) => void;
};

const HeardFromFields = ({
  legend,
  path,
  value,
  errors,
  onChange,
}: HeardFromFieldsProps) => {
  const invalid = !!errors[path];

  return (
    <fieldset aria-describedby={invalid ? errorId(path) : undefined}>
      <legend>{legend}</legend>
      {HEARD_FROM_OPTIONS.map((option, index) => (
        <label key={option.value}>
          <input
            type="radio"
            name={path}
            value={option.value}
            aria-invalid={index === 0 && invalid}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />{' '}
          {option.label}
          <br />
        </label>
      ))}
      <FieldError path={path} errors={errors} />
    </fieldset>
  );
};

type LongAnswerProps = {
  path: string;
  label: string;
  value: string;
  errors: Errors;
  onChange: (value: string) => void;
};

const LongAnswer = ({
  path,
  label,
  value,
  errors,
  onChange,
}: LongAnswerProps) => {
  const invalid = !!errors[path];

  return (
    <p>
      <label htmlFor={path}>{label}</label>
      <br />
      <textarea
        id={path}
        name={path}
        rows={5}
        cols={60}
        maxLength={LIMITS.answer}
        aria-invalid={invalid}
        aria-describedby={invalid ? errorId(path) : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <FieldError path={path} errors={errors} />
    </p>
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
    <p>
      <label>
        <input
          type="checkbox"
          name={path}
          checked={checked}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId(path) : undefined}
          onChange={(event) => onChange(event.target.checked)}
        />{' '}
        {label}{' '}
        <a href="#/pravilnik" target="_blank" rel="noreferrer">
          (pravilnik takmičenja)
        </a>
      </label>
      <FieldError path={path} errors={errors} />
    </p>
  );
};

const Prijava = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const [page, setPage] = useState<Page>('choose');
  const [type, setType] = useState<ApplicationType | null>(null);

  const [members, setMembers] = useState<Member[]>(emptyMembers);
  const [hasFourthMember, setHasFourthMember] = useState(false);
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
  const memberCount = type === 'full_team' && hasFourthMember ? 4 : 3;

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
    goTo(nextType === 'individual' ? 'individual' : 'members');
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
      setPage('members');
    }

    showErrors({ [field]: result.message || fieldErrorMessage(field) });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    if (page === 'members') {
      const nextErrors = validateMembersPage();

      if (Object.keys(nextErrors).length) {
        showErrors(nextErrors);
        return;
      }

      setErrors({});
      goTo('team');
      return;
    }

    if (page === 'team') {
      // Stara greška sa prve strane (npr. duplikat) ne sme da blokira slanje.
      const nextErrors = { ...validateMembersPage(), ...validateTeamPage() };

      if (Object.keys(nextErrors).length) {
        if (Object.keys(nextErrors).some(isMembersPageField)) {
          setPage('members');
        }
        showErrors(nextErrors);
        return;
      }

      void submit();
      return;
    }

    if (page === 'individual') {
      const nextErrors = validateIndividualPage();

      if (Object.keys(nextErrors).length) {
        showErrors(nextErrors);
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
      <h1>Prijava</h1>

      {page === 'choose' && (
        <div>
          <p>Izaberi tip prijave:</p>
          {(Object.keys(TYPE_LABELS) as ApplicationType[]).map((option) => (
            <p key={option}>
              <button type="button" onClick={() => chooseType(option)}>
                {TYPE_LABELS[option]}
              </button>
            </p>
          ))}
        </div>
      )}

      {page === 'done' && (
        <div role="status">
          <h2>Prijava je poslata!</h2>
          <p>Potvrda je poslata na imejl adrese iz prijave.</p>
          <p>
            <a href="#/">Nazad na početnu</a>
          </p>
        </div>
      )}

      {page !== 'choose' && page !== 'done' && type && (
        <form ref={formRef} noValidate onSubmit={handleSubmit}>
          <h2>{TYPE_LABELS[type]}</h2>

          {page === 'members' && (
            <>
              <p>
                <strong>{CAPTAIN_NOTE}</strong>
              </p>

              {Array.from({ length: memberCount }, (_, index) => (
                <MemberFields
                  key={index}
                  legend={
                    index === 0 ? '1. član (kapiten)' : `${index + 1}. član`
                  }
                  prefix={`members.${index}.`}
                  member={members[index]}
                  errors={errors}
                  onChange={(key, value) => updateMember(index, key, value)}
                />
              ))}

              {type === 'full_team' && (
                <p>
                  <label>
                    <input
                      type="checkbox"
                      checked={hasFourthMember}
                      onChange={(event) => {
                        setHasFourthMember(event.target.checked);
                        if (!event.target.checked) {
                          for (const { key } of MEMBER_FIELDS) {
                            clearError(`members.3.${key}`);
                          }
                        }
                      }}
                    />{' '}
                    Imamo i četvrtog člana
                  </label>
                </p>
              )}

              {type === 'missing_member' && (
                <RoleFields
                  legend="Tip četvrtog člana koji vam fali"
                  path="team.missing_roles"
                  value={missingRoles}
                  errors={errors}
                  onChange={(roles) => {
                    setMissingRoles(roles);
                    clearError('team.missing_roles');
                  }}
                />
              )}

              <p>
                <button type="button" onClick={() => goTo('choose')}>
                  Nazad
                </button>{' '}
                <button type="submit">Dalje</button>
              </p>
            </>
          )}

          {page === 'team' && (
            <>
              <p>
                <label htmlFor="team.name">Ime tima</label>
                <br />
                <input
                  id="team.name"
                  name="team.name"
                  type="text"
                  maxLength={LIMITS.team_name}
                  aria-invalid={!!errors['team.name']}
                  aria-describedby={
                    errors['team.name'] ? errorId('team.name') : undefined
                  }
                  value={teamName}
                  onChange={(event) => {
                    setTeamName(event.target.value);
                    clearError('team.name');
                  }}
                />
                <FieldError path="team.name" errors={errors} />
              </p>

              {TEAM_QUESTIONS.map(({ key, label }) => (
                <LongAnswer
                  key={key}
                  path={`team.${key}`}
                  label={label}
                  value={teamAnswers[key]}
                  errors={errors}
                  onChange={(value) => {
                    setTeamAnswers((current) => ({ ...current, [key]: value }));
                    clearError(`team.${key}`);
                  }}
                />
              ))}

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
            </>
          )}

          {page === 'individual' && (
            <>
              <p>
                <strong>{INDIVIDUAL_NOTE}</strong>
              </p>

              <MemberFields
                legend="Osnovne informacije"
                prefix="participant."
                member={participant}
                errors={errors}
                onChange={updateParticipant}
              />

              <RoleFields
                legend="U kom domenu želiš da se priključiš timu?"
                path="answers.preferred_roles"
                value={preferredRoles}
                errors={errors}
                onChange={(roles) => {
                  setPreferredRoles(roles);
                  clearError('answers.preferred_roles');
                }}
              />

              {INDIVIDUAL_QUESTIONS.map(({ key, label }) => (
                <LongAnswer
                  key={key}
                  path={`answers.${key}`}
                  label={label}
                  value={individualAnswers[key]}
                  errors={errors}
                  onChange={(value) => {
                    setIndividualAnswers((current) => ({
                      ...current,
                      [key]: value,
                    }));
                    clearError(`answers.${key}`);
                  }}
                />
              ))}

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
            </>
          )}

          {(page === 'team' || page === 'individual') && (
            <>
              <RulesField
                label={rulesLabel}
                checked={rulesAccepted}
                errors={errors}
                onChange={(checked) => {
                  setRulesAccepted(checked);
                  clearError('rules_accepted');
                }}
              />

              {formError && <p role="alert">{formError}</p>}

              <p>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => goTo(page === 'team' ? 'members' : 'choose')}
                >
                  Nazad
                </button>{' '}
                <button type="submit" disabled={submitting}>
                  {submitting ? 'Slanje...' : 'Pošalji prijavu'}
                </button>
              </p>
            </>
          )}
        </form>
      )}
    </section>
  );
};

export default Prijava;
