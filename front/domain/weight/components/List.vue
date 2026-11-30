<script setup lang="ts">
const {
  rows,
  editingId,
  draft,
  editError,
  isSavingEdit,
  removingId,
  isRemoving,
  hasRemovalFailed,
  startEdit,
  cancelEdit,
  saveEdit,
  confirmRemoval,
} = useWeightList();
</script>

<template>
  <ul class="grid gap-2">
    <li v-if="hasRemovalFailed">
      <UAlert
        role="alert"
        color="error"
        variant="subtle"
        icon="i-lucide-triangle-alert"
        :title="$t('weight.log.removeFailed')"
      />
    </li>
    <WeightRow
      v-for="row in rows"
      :key="row.entry.id"
      v-model:draft="draft"
      :row="row"
      :is-editing="editingId === row.entry.id"
      :is-asking-removal="removingId === row.entry.id"
      :edit-error="editError"
      :is-saving-edit="isSavingEdit"
      :is-removing="isRemoving"
      @start-edit="startEdit(row.entry)"
      @cancel-edit="cancelEdit"
      @save-edit="saveEdit"
      @ask-removal="removingId = row.entry.id"
      @cancel-removal="removingId = undefined"
      @confirm-removal="confirmRemoval(row.entry.id)"
    />
  </ul>
</template>
