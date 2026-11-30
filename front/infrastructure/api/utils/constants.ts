// `/auth/*` answers 401 for a wrong password or a wrong confirmation, which is
// a result, not an ended session.
export const ANSWERS_401_AS_RESULT = '/auth/';

export const PAYLOAD_METHODS: ReadonlySet<string> = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
