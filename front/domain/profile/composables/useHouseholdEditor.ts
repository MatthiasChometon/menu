import type { MeasurementsInput } from '#gql';
import type { HouseholdDraft } from '../types/household-draft.type';
import type { Member, MemberAnswers } from './useHousehold';

// The member being filled in or removed, and what saving or removing does to the
// household. Only one member is edited at a time and it takes over the section.
export const useHouseholdEditor = ({
  add,
  update,
  remove,
}: {
  add: (name: string, answers: MemberAnswers) => Promise<void>;
  update: (id: string, name: string, answers: MemberAnswers) => Promise<void>;
  remove: (id: string) => Promise<void>;
}): {
  draft: Ref<HouseholdDraft | undefined>;
  removing: Ref<string | undefined>;
  hasFailed: Ref<boolean>;
  startAdding: () => void;
  startEditing: (member: Member) => void;
  close: () => void;
  saveAnswers: (answers: MeasurementsInput) => Promise<void>;
  confirmRemoval: (id: string) => Promise<void>;
} => {
  const { hasFailed, run } = useAttempt();

  const draft = ref<HouseholdDraft>();
  const removing = ref<string>();

  const startAdding = (): void => {
    draft.value = { name: '' };
  };

  const startEditing = (member: Member): void => {
    draft.value = { id: member.id, name: member.name, answers: answersOfMember(member) };
  };

  const close = (): void => {
    draft.value = undefined;
  };

  // The name is asked first and on its own: it is one short answer, and putting
  // it inside the wizard would mean a ninth step that is not a question about
  // anybody's body.
  const saveAnswers = async (answers: MeasurementsInput): Promise<void> => {
    const current = draft.value;
    if (current === undefined) return;

    if (current.id === undefined) await add(current.name, answers);
    else await update(current.id, current.name, answers);

    close();
  };

  const confirmRemoval = async (id: string): Promise<void> => {
    removing.value = undefined;
    await run(() => remove(id));
  };

  return {
    draft,
    removing,
    hasFailed,
    startAdding,
    startEditing,
    close,
    saveAnswers,
    confirmRemoval,
  };
};
