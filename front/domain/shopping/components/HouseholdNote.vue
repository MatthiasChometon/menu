<script setup lang="ts">
// Says who the list is weighed for, while that is still being found out, or
// that it is not weighed for anyone.
const { isPending, isUnscaled, eaterCount } = defineProps<{
  isPending: boolean;
  isUnscaled: boolean;
  eaterCount: number;
}>();
</script>

<template>
  <USkeleton v-if="isPending" class="mt-3 h-5 w-56" />
  <!-- The household never came back — no signal at the back of a shop is
       the usual reason. The list is still the menu's, so it is worth
       reading; what it is not is weighed for this household, and that has
       to be said rather than left to be discovered at the till. -->
  <p v-else-if="isUnscaled" class="mt-3 flex items-center gap-1.5 text-sm text-warning">
    <UIcon name="i-lucide-wifi-off" class="size-4 shrink-0" />
    {{ $t('shopping.unscaled') }}
  </p>
  <p v-else-if="eaterCount > 0" class="mt-3 text-sm text-muted">
    {{ $t('shopping.forHousehold') }}
    <span class="font-semibold">
      {{ eaterCount > 1 ? `${eaterCount} ${$t('shopping.people')}` : $t('shopping.onePerson') }}
    </span>
  </p>
</template>
