// Thrown inside the closing transaction to undo what was done for a run that
// someone else had already closed.
export class AlreadyClosed extends Error {}
