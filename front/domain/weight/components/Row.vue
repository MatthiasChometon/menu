<script setup lang="ts">
import type { WeightRowView } from '../composables/useWeightList';
import type { WeightDraft } from '../types/weight.type';

const { row, isEditing, isAskingRemoval, editError, isSavingEdit, isRemoving } = defineProps<{
  row: WeightRowView;
  isEditing: boolean;
  isAskingRemoval: boolean;
  editError: string | undefined;
  isSavingEdit: boolean;
  isRemoving: boolean;
}>();

const draft = defineModel<WeightDraft | undefined>('draft', { required: true });

const emit = defineEmits<{
  startEdit: [];
  cancelEdit: [];
  saveEdit: [];
  askRemoval: [];
  cancelRemoval: [];
  confirmRemoval: [];
}>();

const { bounds, todayDate } = useWeightLog();
</script>

<template>
  <li class="rounded-2xl border border-default bg-elevated/40 px-4 py-3">
    <div v-if="isEditing && draft" class="grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto]">
      <UFormField :label="$t('weight.log.kgLabel')">
        <UInput
          v-model.number="draft.kg"
          type="number"
          inputmode="decimal"
          step="0.1"
          :min="bounds.minKg"
          :max="bounds.maxKg"
          size="lg"
        />
      </UFormField>
      <UFormField :label="$t('weight.log.dateLabel')">
        <UInput v-model="draft.date" type="date" :max="todayDate" size="lg" />
      </UFormField>
      <UButton color="neutral" variant="ghost" size="lg" @click="emit('cancelEdit')">
        {{ $t('weight.log.cancel') }}
      </UButton>
      <UButton
        size="lg"
        class="font-semibold text-white"
        :loading="isSavingEdit"
        @click="emit('saveEdit')"
      >
        {{ $t('weight.log.save') }}
      </UButton>

      <UAlert
        v-if="editError"
        role="alert"
        class="sm:col-span-4"
        color="error"
        variant="subtle"
        icon="i-lucide-triangle-alert"
        :title="editError"
      />
    </div>

    <div v-else class="flex items-center gap-3">
      <div class="min-w-0 flex-1">
        <p class="text-lg font-bold tabular-nums">
          {{ row.entry.kg.toFixed(1) }}
          <span class="text-sm font-normal text-muted">{{ $t('weight.log.kgUnit') }}</span>
        </p>
        <p class="text-sm text-muted">{{ row.dateLabel }}</p>
      </div>

      <p
        v-if="row.deltaLabel !== undefined"
        class="shrink-0 text-sm font-semibold tabular-nums"
        :class="row.isGain ? 'text-primary' : 'text-warning'"
      >
        {{ row.deltaLabel }}
      </p>

      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-pencil"
        :aria-label="row.editLabel"
        @click="emit('startEdit')"
      />
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-trash-2"
        :aria-label="row.deleteLabel"
        @click="emit('askRemoval')"
      />
    </div>

    <div
      v-if="isAskingRemoval"
      class="mt-3 flex flex-wrap items-center gap-3 border-t border-default pt-3"
    >
      <p class="text-sm">{{ $t('weight.log.deleteConfirm') }}</p>
      <div class="ml-auto flex gap-2">
        <UButton color="neutral" variant="ghost" @click="emit('cancelRemoval')">
          {{ $t('weight.log.cancel') }}
        </UButton>
        <UButton color="error" :loading="isRemoving" @click="emit('confirmRemoval')">
          {{ $t('weight.log.deleteYes') }}
        </UButton>
      </div>
    </div>
  </li>
</template>
