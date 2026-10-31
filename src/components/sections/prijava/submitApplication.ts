import type { ApplicationType, HeardFrom, Role } from './prijavaData';

type MemberPayload = {
  name_surname: string;
  city: string;
  high_school: string;
  grade: number;
  phone_number: string;
  email: string;
};

export type ApplicationPayload =
  | {
      type: 'full_team' | 'missing_member';
      rules_accepted: true;
      team: Record<string, string | Role[]> & {
        name: string;
        heard_from: HeardFrom;
        missing_roles?: Role[];
      };
      members: MemberPayload[];
    }
  | {
      type: Extract<ApplicationType, 'individual'>;
      rules_accepted: true;
      participant: MemberPayload;
      answers: Record<string, string | Role[]> & {
        preferred_roles: Role[];
        heard_from: HeardFrom;
      };
    };

export type SubmitResult =
  | { ok: true }
  // field = putanja polja kao u odgovoru servera (npr. members.2.email).
  | { ok: false; field: string | null; message: string };

type ErrorBody = {
  success?: boolean;
  error?: string;
  field?: string;
  retry_after?: number;
};

const GENERIC_ERROR = 'Prijava trenutno nije poslata. Pokušaj ponovo.';

const lastSegment = (field: string) => field.split('.').pop() ?? field;

const duplicateMessage = (field: string, inApplication: boolean) => {
  if (field === 'team.name') return 'Tim sa ovim imenom je već prijavljen.';

  const key = lastSegment(field);

  if (inApplication) {
    return key === 'email'
      ? 'Isti email je unet za više članova.'
      : 'Isti broj telefona je unet za više članova.';
  }

  return key === 'email'
    ? 'Sa ovim emailom je već poslata prijava.'
    : 'Sa ovim brojem telefona je već poslata prijava.';
};

// Polja koja forma prikazuje. Za ostale greške (npr. "members", "unknown")
// poruka ide ispod dugmeta za slanje.
const isFormField = (field: string | undefined): field is string =>
  !!field &&
  /^(members\.\d\.|participant\.|team\.|answers\.|rules_accepted$)/.test(field);

const retryMessage = (response: Response, body: ErrorBody) => {
  const seconds =
    Number(response.headers.get('Retry-After')) || body.retry_after || 0;
  const minutes = Math.max(1, Math.ceil(seconds / 60));

  return `Previše pokušaja slanja. Pokušaj ponovo za ${minutes} min.`;
};

export const submitApplication = async (
  payload: ApplicationPayload,
): Promise<SubmitResult> => {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabasePublishableKey) {
    console.error(
      'Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY.',
    );
    return { ok: false, field: null, message: GENERIC_ERROR };
  }

  let response: Response;

  try {
    response = await fetch(`${supabaseUrl}/functions/v1/hzs-submit-application`, {
      method: 'POST',
      headers: {
        apikey: supabasePublishableKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error('Slanje prijave nije uspelo.', error);
    return {
      ok: false,
      field: null,
      message: 'Nema veze sa serverom. Proveri internet i pokušaj ponovo.',
    };
  }

  let body: ErrorBody = {};

  try {
    body = (await response.json()) as ErrorBody;
  } catch {
    // Ako odgovor nije JSON, tretira se kao standardna greška ispod.
  }

  if (response.ok && body.success) {
    return { ok: true };
  }

  if (response.status === 429) {
    return { ok: false, field: null, message: retryMessage(response, body) };
  }

  if (body.error === 'applications_not_open') {
    return { ok: false, field: null, message: 'Prijave još nisu otvorene.' };
  }

  if (body.error === 'applications_closed') {
    return { ok: false, field: null, message: 'Prijave su zatvorene.' };
  }

  if (
    body.error === 'duplicate_application' ||
    body.error === 'duplicate_in_application'
  ) {
    const inApplication = body.error === 'duplicate_in_application';
    const field = body.field ?? '';

    if (isFormField(field)) {
      return {
        ok: false,
        field,
        message: duplicateMessage(field, inApplication),
      };
    }

    // Baza je odbila duplikat, ali ne znamo kog člana.
    if (field === 'email' || field === 'phone_number') {
      return {
        ok: false,
        field: null,
        message: duplicateMessage(field, inApplication),
      };
    }
  }

  if (body.error === 'validation_error' && isFormField(body.field)) {
    // Tekst greške bira forma, prema polju.
    return { ok: false, field: body.field, message: '' };
  }

  console.error('hzs-submit-application failed', response.status, body.error);
  return { ok: false, field: null, message: GENERIC_ERROR };
};
