// Deep enough for every query the front sends (profile → targets → fields),
// shallow enough that no one can walk a cycle into it later.
export const MAX_QUERY_DEPTH = 8;
