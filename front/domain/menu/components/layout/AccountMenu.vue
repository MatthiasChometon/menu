<script setup lang="ts">
const localePath = useLocalePath();
const { user } = useAuth();
const { initials, accountItems } = useHeaderMenus();
</script>

<template>
  <ClientOnly>
    <LazyUDropdownMenu v-if="user !== undefined" :items="accountItems">
      <UiPlainButton
        variant="ghost"
        color="neutral"
        size="sm"
        class="size-9 justify-center p-0"
        :aria-label="$t('auth.account')"
      >
        <LazyUAvatar
          :alt="user.name ?? user.email"
          :text="initials"
          size="sm"
          :ui="{ root: 'bg-primary/15 text-primary font-bold' }"
        />
      </UiPlainButton>
    </LazyUDropdownMenu>
    <!-- Signed out, the way back in: the profile moved into the avatar
         menu, which does not exist until you are signed in, so without
         this a signed-out reader had no visible door to sign-in at all.
         It leads to the profile page, which is where the sign-in form
         lives. -->
    <UiPlainButton
      v-else
      :to="localePath('/profil')"
      color="primary"
      variant="soft"
      size="sm"
      class="font-semibold"
    >
      <UIcon name="i-lucide-log-in" class="size-4 shrink-0" />
      {{ $t('auth.signIn') }}
    </UiPlainButton>
    <template #fallback>
      <span class="block size-9 animate-pulse rounded-full bg-elevated" />
    </template>
  </ClientOnly>
</template>
