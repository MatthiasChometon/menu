<script setup lang="ts">
import { MAX_HOUSEHOLD_MEMBERS } from '../constants';

const {
  members,
  isLoading,
  hasFailed: hasLoadFailed,
  refresh,
  add,
  update,
  remove,
} = useHousehold();
const {
  draft,
  removing,
  hasFailed,
  startAdding,
  startEditing,
  close,
  saveAnswers,
  confirmRemoval,
} = useHouseholdEditor({ add, update, remove });
</script>

<template>
  <section class="mt-10">
    <h2 class="text-xl font-bold sm:text-2xl">{{ $t('profile.household.title') }}</h2>
    <p class="mt-1 mb-5 text-muted">{{ $t('profile.household.lead') }}</p>

    <div v-if="isLoading" class="grid gap-2">
      <USkeleton v-for="row in 2" :key="row" class="h-16 rounded-2xl" />
      <span class="sr-only">{{ $t('accessibility.loading') }}</span>
    </div>

    <!-- Not an empty list: "you cook for yourself" would be a lie about people
         who are merely not loaded, and adding one would look like the first. -->
    <UAlert
      v-else-if="hasLoadFailed"
      role="alert"
      color="error"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="$t('profile.household.loadFailed')"
    >
      <template #actions>
        <UButton color="error" variant="subtle" @click="refresh">
          {{ $t('profile.retry') }}
        </UButton>
      </template>
    </UAlert>

    <ProfileHouseholdMemberForm
      v-else-if="draft !== undefined"
      v-model:name="draft.name"
      :answers="draft.answers"
      :save="saveAnswers"
      @cancel="close"
      @saved="close"
    />

    <template v-else>
      <p v-if="members.length === 0" class="mb-4 text-muted">
        {{ $t('profile.household.empty') }}
      </p>

      <ul v-else class="mb-4 grid gap-2">
        <li
          v-for="member in members"
          :key="member.id"
          class="rounded-2xl border border-default bg-elevated/40 px-4 py-3"
        >
          <div class="flex items-center gap-3">
            <div class="min-w-0 flex-1">
              <p class="truncate font-semibold">{{ member.name }}</p>
              <p class="text-sm text-muted tabular-nums">
                {{ $t('profile.household.kcalPerDay', { kcal: member.targets.kcal }) }}
              </p>
            </div>
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-lucide-pencil"
              :aria-label="$t('profile.household.edit', { name: member.name })"
              @click="startEditing(member)"
            />
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-lucide-trash-2"
              :aria-label="$t('profile.household.remove', { name: member.name })"
              @click="removing = member.id"
            />
          </div>

          <!-- Asked in place rather than in a dialog: the name being removed
               stays on screen, above the button that removes it. -->
          <div
            v-if="removing === member.id"
            class="mt-3 flex flex-wrap items-center gap-3 border-t border-default pt-3"
          >
            <p class="text-sm">
              {{ $t('profile.household.removeConfirm', { name: member.name }) }}
            </p>
            <div class="ml-auto flex gap-2">
              <UButton color="neutral" variant="ghost" @click="removing = undefined">
                {{ $t('profile.household.cancel') }}
              </UButton>
              <UButton color="error" @click="confirmRemoval(member.id)">
                {{ $t('profile.household.removeYes') }}
              </UButton>
            </div>
          </div>
        </li>
      </ul>

      <UAlert
        v-if="hasFailed"
        role="alert"
        class="mb-4"
        color="error"
        variant="subtle"
        icon="i-lucide-triangle-alert"
        :title="$t('profile.household.error')"
      />

      <p v-if="members.length >= MAX_HOUSEHOLD_MEMBERS" class="text-muted">
        {{ $t('profile.household.full') }}
      </p>
      <UButton
        v-else
        size="xl"
        block
        variant="outline"
        icon="i-lucide-user-plus"
        @click="startAdding"
      >
        {{ $t('profile.household.add') }}
      </UButton>
    </template>
  </section>
</template>
