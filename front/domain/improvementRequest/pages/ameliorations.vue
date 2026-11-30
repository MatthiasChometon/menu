<script setup lang="ts">
import type { ImprovementRequestsQuery } from '#gql';
import { ImprovementStatus } from '#gql/default';

type Suggestion = ImprovementRequestsQuery['improvementRequests'][number];

const { t } = useNuxtApp().$i18n;
const { dateLabel } = useReportDate();
const { isAdmin, hasFailed: adminFailed, retry: retryAdmin } = useAdmin();
const { hasFailed: actionFailed, run } = useAttempt();

useSeoMeta({ title: (): string => t('improvement.admin.title') });
useHead({ meta: [{ name: 'robots', content: 'noindex' }] });

const { data, error, refresh } = useAsyncData(
  'improvement:requests',
  async (): Promise<Suggestion[]> => {
    if (!isAdmin.value) return [];

    const result = await GqlImprovementRequests();
    return result.improvementRequests;
  },
  { server: false, watch: [isAdmin] },
);

const suggestions = computed((): Suggestion[] => data.value ?? []);

const importanceLabel = (importance: string): string =>
  ({
    NICE_TO_HAVE: t('improvement.niceToHave'),
    WOULD_HELP: t('improvement.wouldHelp'),
    IMPORTANT: t('improvement.important'),
  })[importance] ?? importance;

const statusLabel = (status: string): string =>
  ({
    NEW: t('improvement.admin.statusNew'),
    PLANNED: t('improvement.admin.statusPlanned'),
    DONE: t('improvement.admin.statusDone'),
    DECLINED: t('improvement.admin.statusDeclined'),
  })[status] ?? status;

const importanceColour = (importance: string): 'primary' | 'warning' | 'neutral' =>
  importance === 'IMPORTANT' ? 'primary' : importance === 'WOULD_HELP' ? 'warning' : 'neutral';

const setStatus = async (id: string, status: ImprovementStatus): Promise<void> => {
  await run(async (): Promise<void> => {
    await GqlSetImprovementStatus({ input: { id, status } });
    await refresh();
  });
};
</script>

<template>
  <BugReportAdminList
    :title="$t('improvement.admin.title')"
    :lead="$t('improvement.admin.lead')"
    :has-failed="adminFailed || error !== undefined"
    :is-admin="isAdmin"
    :is-empty="suggestions.length === 0"
    :has-action-failed="actionFailed"
    :load-failed="$t('improvement.admin.loadFailed')"
    :retry-label="$t('improvement.admin.retry')"
    :forbidden="$t('improvement.admin.forbidden')"
    :empty="$t('improvement.admin.empty')"
    :action-failed="$t('improvement.admin.actionFailed')"
    @retry="adminFailed ? retryAdmin() : refresh()"
  >
    <li v-for="suggestion in suggestions" :key="suggestion.id">
      <UCard
        :ui="{ body: 'space-y-3' }"
        :class="(suggestion.status === 'DONE' || suggestion.status === 'DECLINED') && 'opacity-60'"
      >
        <div class="flex flex-wrap items-center gap-2">
          <UBadge :color="importanceColour(suggestion.importance)" variant="subtle" size="sm">
            {{ importanceLabel(suggestion.importance) }}
          </UBadge>
          <UBadge v-if="suggestion.status !== 'NEW'" color="neutral" variant="subtle" size="sm">
            {{ statusLabel(suggestion.status) }}
          </UBadge>
          <span class="ml-auto text-xs text-muted tabular-nums">
            {{ dateLabel(suggestion.createdAt) }}
          </span>
        </div>

        <p class="whitespace-pre-wrap">{{ suggestion.message }}</p>

        <dl class="grid gap-x-4 gap-y-1 text-xs text-muted sm:grid-cols-2">
          <div class="flex gap-2">
            <dt class="font-medium">{{ $t('improvement.admin.page') }}</dt>
            <dd class="truncate">{{ suggestion.context.page }}</dd>
          </div>
          <div class="flex gap-2">
            <dt class="font-medium">{{ $t('improvement.admin.screen') }}</dt>
            <dd>{{ suggestion.context.viewport }}</dd>
          </div>
          <div v-if="suggestion.requestedBy !== null" class="flex gap-2 sm:col-span-2">
            <dt class="font-medium">{{ $t('auth.signedInAs') }}</dt>
            <dd class="truncate">{{ suggestion.requestedBy }}</dd>
          </div>
        </dl>

        <div class="flex flex-wrap gap-2">
          <UButton
            v-if="suggestion.status !== 'PLANNED'"
            icon="i-lucide-calendar-check"
            size="xs"
            variant="soft"
            @click="setStatus(suggestion.id, ImprovementStatus.PLANNED)"
          >
            {{ $t('improvement.admin.markPlanned') }}
          </UButton>
          <UButton
            v-if="suggestion.status !== 'DONE'"
            icon="i-lucide-check"
            size="xs"
            variant="soft"
            @click="setStatus(suggestion.id, ImprovementStatus.DONE)"
          >
            {{ $t('improvement.admin.markDone') }}
          </UButton>
          <UButton
            v-if="suggestion.status !== 'DECLINED'"
            icon="i-lucide-archive"
            size="xs"
            variant="ghost"
            color="neutral"
            @click="setStatus(suggestion.id, ImprovementStatus.DECLINED)"
          >
            {{ $t('improvement.admin.decline') }}
          </UButton>
          <UButton
            v-if="suggestion.status !== 'NEW'"
            icon="i-lucide-undo-2"
            size="xs"
            variant="ghost"
            color="neutral"
            @click="setStatus(suggestion.id, ImprovementStatus.NEW)"
          >
            {{ $t('improvement.admin.reopen') }}
          </UButton>
        </div>
      </UCard>
    </li>
  </BugReportAdminList>
</template>
