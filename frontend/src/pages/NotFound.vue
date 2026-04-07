<template>
  <div class="eco-page flex min-h-[68vh] max-w-4xl flex-col items-center justify-center text-center">
    <div class="eco-kicker">404</div>
    <h1 class="title-display mt-4 text-4xl text-brand-stone sm:text-5xl">{{ $t('notFound.title') }}</h1>
    <p class="mt-4 max-w-xl text-sm leading-8 text-brand-stone/74 sm:text-base">{{ $t('notFound.desc') }}</p>
    <RouterLink
      to="/"
      class="eco-btn-primary eco-focus-ring mt-7 px-7 py-3 text-sm"
    >
      {{ $t('common.backHome') }}
    </RouterLink>
  </div>
</template>
