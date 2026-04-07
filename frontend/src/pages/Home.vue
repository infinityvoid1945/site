<template>
  <div class="eco-page">
    <section class="eco-hero px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
      <div class="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div class="eco-fade-up">
          <div class="eco-kicker">{{ $t('home.hero.kicker') }}</div>
          <h1 class="title-display mt-5 text-4xl text-brand-stone md:text-5xl">
            {{ $t('home.hero.title') }}
          </h1>
          <p class="mt-5 max-w-2xl text-base leading-8 text-brand-stone/76 sm:text-lg">
            {{ $t('home.hero.desc') }}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <RouterLink
              to="/shop"
              class="eco-btn-primary eco-focus-ring w-full px-7 py-3 text-sm sm:w-auto"
            >
              {{ $t('home.hero.ctaShop') }}
            </RouterLink>
            <RouterLink
              to="/donate"
              class="eco-btn-secondary eco-focus-ring w-full px-7 py-3 text-sm sm:w-auto"
            >
              {{ $t('home.hero.ctaDonate') }}
            </RouterLink>
          </div>
        </div>

        <div class="glass-panel eco-fade-delay p-6 sm:p-7">
          <div class="text-xs font-semibold uppercase tracking-[0.2em] text-brand-ocean/86">{{ $t('home.mission.title') }}</div>
          <div class="mt-4 space-y-3 text-sm leading-7 text-brand-stone/72">
            <div class="rounded-2xl border border-brand-mist/70 bg-white/90 p-4">
              <div class="text-xs font-semibold text-brand-ocean">{{ $t('home.mission.education') }}</div>
              <div class="mt-1.5">{{ $t('home.mission.educationDesc') }}</div>
            </div>
            <div class="rounded-2xl border border-brand-mist/70 bg-white/90 p-4">
              <div class="text-xs font-semibold text-brand-ocean">{{ $t('home.mission.craft') }}</div>
              <div class="mt-1.5">{{ $t('home.mission.craftDesc') }}</div>
            </div>
            <div class="rounded-2xl border border-brand-mist/70 bg-white/90 p-4">
              <div class="text-xs font-semibold text-brand-ocean">{{ $t('home.mission.donation') }}</div>
              <div class="mt-1.5">{{ $t('home.mission.donationDesc') }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="eco-grid-card p-6">
        <div class="text-xs text-brand-stone/60">{{ $t('home.stats.title1') }}</div>
        <div class="mt-2 text-3xl font-semibold text-brand-stone">{{ $t('home.stats.value1') }}</div>
        <p class="mt-3 text-sm leading-7 text-brand-stone/74">{{ $t('home.stats.desc1') }}</p>
      </div>
      <div class="eco-grid-card p-6">
        <div class="text-xs text-brand-stone/60">{{ $t('home.stats.title2') }}</div>
        <div class="mt-2 text-3xl font-semibold text-brand-stone">{{ $t('home.stats.value2') }}</div>
        <p class="mt-3 text-sm leading-7 text-brand-stone/74">{{ $t('home.stats.desc2') }}</p>
      </div>
      <div class="eco-grid-card p-6">
        <div class="text-xs text-brand-stone/60">{{ $t('home.stats.title3') }}</div>
        <div class="mt-2 text-3xl font-semibold text-brand-stone">{{ $t('home.stats.value3') }}</div>
        <p class="mt-3 text-sm leading-7 text-brand-stone/74">{{ $t('home.stats.desc3') }}</p>
      </div>
      <div class="eco-grid-card p-6">
        <div class="text-xs text-brand-stone/60">{{ $t('home.stats.title4') }}</div>
        <div class="mt-2 text-3xl font-semibold text-brand-stone">{{ $t('home.stats.value4') }}</div>
        <p class="mt-3 text-sm leading-7 text-brand-stone/74">{{ $t('home.stats.desc4') }}</p>
      </div>
    </section>

    <section class="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div class="eco-panel p-8">
        <div class="eco-kicker">{{ $t('home.path.kicker') }}</div>
        <h2 class="title-display mt-4 text-3xl text-brand-stone">{{ $t('home.path.title') }}</h2>
        <p class="mt-4 text-sm leading-7 text-brand-stone/74">
          {{ $t('home.path.desc') }}
        </p>
        <ul class="mt-6 space-y-3 text-sm text-brand-stone/78">
          <li class="eco-pill px-4 py-3">· {{ $t('home.path.item1') }}</li>
          <li class="eco-pill px-4 py-3">· {{ $t('home.path.item2') }}</li>
          <li class="eco-pill px-4 py-3">· {{ $t('home.path.item3') }}</li>
        </ul>
      </div>
      <div class="eco-panel-strong p-8">
        <div class="eco-kicker text-brand-mist">{{ $t('home.transparency.kicker') }}</div>
        <h2 class="title-display mt-4 text-3xl">{{ $t('home.transparency.title') }}</h2>
        <p class="mt-4 text-sm leading-7 text-white/84">
          {{ $t('home.transparency.desc') }}
        </p>
        <div class="mt-6 grid gap-4 text-sm text-white/84 sm:grid-cols-2">
          <div class="rounded-2xl border border-white/18 bg-white/10 p-4">
            <div class="text-xs uppercase tracking-[0.2em] text-white/66">{{ $t('home.transparency.usageTitle') }}</div>
            <p class="mt-2">{{ $t('home.transparency.usageDesc') }}</p>
          </div>
          <div class="rounded-2xl border border-white/18 bg-white/10 p-4">
            <div class="text-xs uppercase tracking-[0.2em] text-white/66">{{ $t('home.transparency.disclosureTitle') }}</div>
            <p class="mt-2">{{ $t('home.transparency.disclosureDesc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="eco-panel mt-12 px-7 py-9 sm:px-8 sm:py-10">
      <div class="flex flex-col gap-10 lg:flex-row lg:items-center">
        <div class="flex-1">
          <div class="eco-kicker">{{ $t('home.products.kicker') }}</div>
          <h2 class="title-display mt-4 text-3xl text-brand-stone">{{ $t('home.products.title') }}</h2>
          <p class="mt-4 text-sm leading-8 text-brand-stone/74 sm:text-base">
            {{ $t('home.products.desc') }}
          </p>
          <div class="mt-6 flex flex-wrap gap-3 text-sm text-brand-stone/74">
            <div class="eco-pill px-4 py-2">{{ $t('home.products.chip1') }}</div>
            <div class="eco-pill px-4 py-2">{{ $t('home.products.chip2') }}</div>
            <div class="eco-pill px-4 py-2">{{ $t('home.products.chip3') }}</div>
          </div>
        </div>
        <div class="grid flex-1 gap-4 sm:grid-cols-2">
          <div class="eco-grid-card p-5">
            <div class="text-sm font-semibold text-brand-stone">{{ $t('home.products.card1') }}</div>
            <p class="mt-2 text-sm leading-7 text-brand-stone/74">{{ $t('home.products.card1Desc') }}</p>
            <RouterLink to="/shop" class="mt-4 inline-block text-sm font-semibold text-brand-ocean hover:text-brand-deep">
              {{ $t('home.products.viewDetail') }}
            </RouterLink>
          </div>
          <div class="eco-grid-card p-5">
            <div class="text-sm font-semibold text-brand-stone">{{ $t('home.products.card2') }}</div>
            <p class="mt-2 text-sm leading-7 text-brand-stone/74">{{ $t('home.products.card2Desc') }}</p>
            <RouterLink to="/shop" class="mt-4 inline-block text-sm font-semibold text-brand-ocean hover:text-brand-deep">
              {{ $t('home.products.viewDetail') }}
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="eco-panel-strong mt-12 px-7 py-9 sm:px-8 sm:py-10">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div class="eco-kicker text-brand-mist">{{ $t('home.donate.kicker') }}</div>
          <h2 class="title-display mt-4 text-3xl">{{ $t('home.donate.title') }}</h2>
          <p class="mt-3 text-sm leading-7 text-white/82 sm:text-base">{{ $t('home.donate.desc') }}</p>
        </div>
        <RouterLink
          to="/donate"
          class="eco-focus-ring w-full rounded-full bg-white px-7 py-3 text-center text-sm font-semibold text-brand-deep transition hover:bg-brand-mist sm:w-auto"
        >
          {{ $t('home.donate.button') }}
        </RouterLink>
      </div>
    </section>
  </div>
</template>
