<template>
  <div class="eco-page">
    <section class="eco-hero px-6 py-8 sm:px-9 sm:py-10">
      <div class="eco-kicker">{{ $t('about.kicker') }}</div>
      <h1 class="title-display mt-4 text-4xl text-brand-stone sm:text-5xl">{{ $t('about.title') }}</h1>
      <p class="mt-5 max-w-4xl text-base leading-8 text-brand-stone/75 sm:text-lg">
        {{ $t('about.desc') }}
        <a
          class="font-semibold text-brand-ocean underline decoration-brand-gold/60 decoration-2 underline-offset-4"
          href="https://en.srschina.org.cn/"
          target="_blank"
          rel="noreferrer"
        >
          Roots &amp; Shoots
        </a>
      </p>
      <div class="mt-6 grid gap-3 text-sm text-brand-stone/74 md:grid-cols-3">
        <div class="eco-pill px-4 py-3">{{ $t('about.focus1') }}</div>
        <div class="eco-pill px-4 py-3">{{ $t('about.focus2') }}</div>
        <div class="eco-pill px-4 py-3">{{ $t('about.focus3') }}</div>
      </div>
    </section>

    <section class="mt-10 grid gap-4 md:grid-cols-2">
      <div class="eco-grid-card p-6">
        <div class="text-sm font-semibold text-brand-ocean">{{ $t('about.metaphorTitle') }}</div>
        <p class="mt-4 text-sm leading-7 text-brand-stone/74">{{ $t('about.metaphorDesc') }}</p>
      </div>
      <div class="eco-grid-card p-6">
        <div class="text-sm font-semibold text-brand-ocean">{{ $t('about.chinaTitle') }}</div>
        <p class="mt-4 text-sm leading-7 text-brand-stone/74">{{ $t('about.chinaDesc') }}</p>
      </div>
    </section>

    <section class="eco-panel mt-10 p-8">
      <div class="eco-kicker">{{ $t('about.sclsKicker') }}</div>
      <h2 class="title-display mt-4 text-3xl text-brand-stone">{{ $t('about.sclsTitle') }}</h2>
      <p class="mt-4 text-sm leading-8 text-brand-stone/74">{{ $t('about.sclsDesc') }}</p>
      <div class="mt-6 rounded-2xl border border-brand-mist/80 bg-brand-mist/50 p-4 text-sm leading-7 text-brand-stone/76">
        {{ $t('about.sclsInvite') }}
      </div>
    </section>
  </div>
</template>
