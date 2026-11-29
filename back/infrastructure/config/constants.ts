export const DEFAULT_PORT = 3779;

export const MAX_TCP_PORT = 65_535;

/** Without these the service cannot start. */
export const REQUIRED_VARIABLES: readonly string[] = ['DATABASE_URL', 'JWT_SECRET'];
