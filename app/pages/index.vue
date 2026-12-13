<template>
  <div>
    <!-- Hero: adegan pixel art jalan ruko (gaya baru 2026-12-13; gaya navy lama di tag git backup/tampilan-navy-2026-12-13). -->
    <!-- pt = tinggi header: header transparan menumpang di atas hero (lihat layouts/default.vue). -->
    <section class="relative isolate overflow-hidden bg-[#FEF3DC] pt-16 lg:pt-[72px]">
      <picture>
        <source media="(max-width: 767px)" srcset="/hero/kreator-mobile.webp" width="1080" height="1920">
        <img src="/hero/kreator-desktop.webp" width="1920" height="1080" alt="" fetchpriority="high" class="absolute inset-0 -z-10 h-full w-full object-cover object-bottom">
      </picture>
      <!-- Logo resmi platform melayang di langit adegan (desktop). Versi pixel art (gambar di /brand/sosmed) atas permintaan pemilik. -->
      <div class="pointer-events-none absolute inset-0 -z-[6] hidden md:block bg-[radial-gradient(ellipse_40%_42%_at_50%_42%,#FEF3DC_60%,transparent)]" aria-hidden="true" />
      <div class="pointer-events-none absolute inset-0 -z-[5] hidden lg:block" aria-hidden="true">
        <span v-for="tile in heroLogos" :key="tile.name" class="float-tile absolute grid overflow-hidden h-16 w-16 place-items-center rounded-2xl border-2 border-[#F3DDB8] bg-white shadow-[4px_4px_0_#E9C893]" :style="tile.style">
          <img :src="`/brand/sosmed/${tile.name}.webp`" alt="" width="128" height="128" class="h-12 w-12">
        </span>
      </div>
      <div class="container-page flex min-h-[calc(100svh-64px)] flex-col items-center pb-[62vw] pt-10 text-center sm:pb-[48vw] md:pb-[30vw] lg:min-h-[calc(100svh-72px)] lg:pb-[24vw] lg:pt-14 xl:pb-[20vw]">
        <p class="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 py-1.5 pl-2 pr-4 text-caption font-semibold text-ink shadow-sm">
          <span class="grid h-6 w-6 place-items-center rounded-full bg-[#EEF4FF]"><MetaLogo class="h-3 w-4 text-[#0866FF]" /></span>
          Meta Tech Provider resmi
        </p>
        <img src="/brand/rinkbolt-pixel.svg" alt="RinkBolt" width="290" height="20" class="pixel mt-6 w-[min(88vw,40rem)]">
        <h1 class="mt-5 max-w-[46rem] text-[1.75rem] font-bold leading-tight tracking-tight text-ink sm:text-display-lg">
          WhatsApp resmi + auto-posting sosmed, satu dashboard.
        </h1>
        <ul class="mt-4 flex items-center gap-2 lg:hidden" aria-label="Platform yang didukung">
          <li v-for="tile in heroLogos" :key="tile.name" class="grid h-10 w-10 place-items-center overflow-hidden rounded-xl border-2 border-[#F3DDB8] bg-white shadow-[3px_3px_0_#E9C893]"><img :src="`/brand/sosmed/${tile.name}.webp`" alt="" width="128" height="128" class="h-8 w-8"><span class="sr-only">{{ platformLabel[tile.name] }}</span></li>
        </ul>
        <p class="mt-4 max-w-[38rem] text-body text-ink-muted sm:text-body-lg">
          Balas dan broadcast lewat WhatsApp Business API resmi tanpa takut nomor diblokir. Jadwalkan konten ke Instagram, Threads, dan YouTube, lalu pantau insight-nya dari tempat yang sama. TikTok segera hadir.
        </p>
        <div class="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a :href="SIGNUP_URL" class="btn btn-primary btn-lg">Coba gratis {{ trialDays }} hari <ArrowRight class="h-5 w-5" aria-hidden="true" /></a>
          <a :href="WHATSAPP_URL" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-lg bg-white">Tanya tim kami</a>
        </div>
        <ul class="mt-6 grid grid-cols-2 gap-x-4 gap-y-1.5 rounded-2xl bg-white/85 px-4 py-2.5 text-left text-caption text-ink-muted shadow-sm sm:flex sm:flex-wrap sm:justify-center sm:gap-x-5 sm:px-5 sm:text-body-sm">
          <li v-for="point in heroPoints" :key="point" class="flex items-center gap-2"><Check class="h-4 w-4 text-success" aria-hidden="true" />{{ point }}</li>
        </ul>
      </div>
    </section>

    <!-- Dasbor: inbox WhatsApp + jadwal posting, dipindah dari hero lama. -->
    <section class="bg-white py-16 lg:py-20">
      <div class="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <h2 class="text-display-lg text-ink">Satu dashboard untuk chat dan konten</h2>
          <div class="mt-7 grid gap-3">
            <div class="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
              <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sunken"><PlatformLogo name="whatsapp" class="h-6 w-6" /></span>
              <span>
                <span class="block text-label text-ink">WhatsApp Gateway resmi</span>
                <span class="block text-caption text-ink-muted">Cloud API Meta, bukan aplikasi tembakan</span>
              </span>
            </div>
            <div class="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
              <span class="flex shrink-0 -space-x-2">
                <span v-for="name in socials" :key="name" class="grid h-9 w-9 place-items-center rounded-full bg-white ring-2 ring-line"><PlatformLogo :name="name" class="h-[18px] w-[18px]" /></span>
              </span>
              <span>
                <span class="block text-label text-ink">Auto-posting 3 sosmed</span>
                <span class="block text-caption text-ink-muted">Jadwal, utas, dan insight. TikTok segera hadir.</span>
              </span>
            </div>
          </div>
        </div>

        <div class="relative py-6 sm:py-10">
          <div class="absolute -right-10 top-0 aspect-square w-[72%] rounded-full bg-brand-soft sm:left-1/2 sm:right-auto sm:top-1/2 sm:w-[78%] sm:-translate-x-1/2 sm:-translate-y-1/2" aria-hidden="true" />
          <InboxMockup class="relative" />
          <div class="settle-in relative mt-4 rounded-xl border border-line bg-white p-4 text-ink shadow-lg sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:w-[19rem]">
            <p class="text-label">Terjadwal hari ini</p>
            <ul class="mt-3 space-y-2.5">
              <li v-for="item in heroSchedule" :key="item.name" class="flex items-center gap-3">
                <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sunken"><PlatformLogo :name="item.name" class="h-4 w-4" /></span>
                <span class="min-w-0 flex-1 truncate text-body-sm">{{ item.title }}</span>
                <span class="shrink-0 text-caption tabular-nums text-ink-subtle">{{ item.time }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Bukti jalur resmi -->
    <section class="border-y border-line bg-sunken">
      <div class="container-page flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
        <div class="flex items-center gap-4">
          <span class="flex items-center gap-2 text-ink"><MetaLogo class="h-6 w-8 text-[#0866FF]" /><span class="text-heading-3">Meta</span></span>
          <span class="h-8 w-px bg-line" aria-hidden="true" />
          <span>
            <span class="block text-label text-ink">Tech Provider resmi</span>
            <span class="block text-caption text-ink-subtle">WhatsApp Business Platform (Cloud API)</span>
          </span>
        </div>
        <div>
          <p class="text-caption text-ink-subtle">Terhubung lewat jalur resmi tiap platform</p>
          <ul class="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
            <li v-for="name in allPlatforms" :key="name" class="flex items-center gap-2 text-label text-ink">
              <PlatformLogo :name="name" class="h-6 w-6" />{{ platformLabel[name] }}
              <span v-if="name === 'tiktok'" class="rounded-full border border-line bg-white px-2 py-0.5 text-caption text-ink-muted">Segera</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Video showcase (dibuat di repo eksperimen-claude-motion, vo/2026-12-04-showcase-rinkbolt) -->
    <section id="video" class="section scroll-mt-16">
      <div class="container-page">
        <div class="mx-auto max-w-[40rem] text-center">
          <p class="eyebrow">Lihat cara kerjanya</p>
          <h2 class="section-title">RinkBolt dalam 50 detik.</h2>
          <p class="section-lead">Jadwal posting, insight, komentar otomatis, sampai asisten AI, semuanya dari satu tempat.</p>
        </div>
        <div class="mx-auto mt-10 max-w-[64rem] overflow-hidden rounded-xl border border-line bg-sunken shadow-[0_40px_80px_-40px_rgba(3,40,56,0.35)]">
          <video
            class="block aspect-video w-full"
            src="/video/showcase-rinkbolt.mp4"
            poster="/video/showcase-rinkbolt.jpg"
            controls
            playsinline
            preload="none"
            aria-label="Video showcase RinkBolt: jadwal posting, insight, komentar otomatis, dan asisten AI"
          />
        </div>
      </div>
    </section>

    <!-- Fitur -->
    <section id="fitur" class="section scroll-mt-16">
      <div class="container-page">
        <div class="max-w-[40rem]">
          <p class="eyebrow">Fitur</p>
          <h2 class="section-title">Dari DM pertama sampai repeat order.</h2>
          <p class="section-lead">Semua yang tim kamu butuhkan buat ngobrol sama pelanggan, tanpa gonta-ganti HP dan aplikasi.</p>
        </div>

        <div class="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <article class="rounded-xl bg-sunken p-6 sm:p-8 lg:col-span-7">
            <p class="eyebrow">Broadcast</p>
            <h3 class="mt-3 text-heading-3 text-ink sm:text-heading-2">Kirim promo ke ribuan kontak, tetap terasa personal.</h3>
            <p class="mt-3 max-w-[32rem] text-body-sm text-ink-muted sm:text-body">Pilih segmen, pakai template yang disetujui Meta, sisipkan nama pelanggan, lalu jadwalkan. Pengiriman berjalan bertahap supaya nomormu aman.</p>
            <CampaignPreview class="mt-8" />
          </article>

          <ul class="lg:col-span-5">
            <li v-for="f in features" :key="f.title" class="flex gap-4 border-t border-line py-5 first:border-t-0 first:pt-0 lg:first:pt-2">
              <component :is="f.icon" class="mt-0.5 h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
              <div>
                <h3 class="text-body font-semibold text-ink">{{ f.title }}</h3>
                <p class="mt-1 text-body-sm text-ink-muted">{{ f.desc }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Posting otomatis ke banyak sosmed -->
    <section id="posting" class="section scroll-mt-16 border-t border-line">
      <div class="container-page grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div class="min-w-0 lg:col-span-6">
          <p class="eyebrow">Posting otomatis</p>
          <h2 class="section-title">Bukan cuma chat. Konten ke tiga sosmed juga beres dari sini.</h2>
          <p class="section-lead">Tulis sekali, jadwalkan ke Instagram, Threads, dan YouTube, lalu lihat mana yang paling ramai. TikTok segera hadir. Tim kamu tidak perlu login ke tiap aplikasi.</p>
          <ul class="mt-8 space-y-5">
            <li v-for="p in postingFeatures" :key="p.title" class="flex gap-4">
              <component :is="p.icon" class="mt-0.5 h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
              <div>
                <h3 class="text-body font-semibold text-ink">{{ p.title }}</h3>
                <p class="mt-1 text-body-sm text-ink-muted">{{ p.desc }}</p>
              </div>
            </li>
          </ul>
        </div>

        <div class="min-w-0 lg:col-span-6">
          <InsightMockup />
        </div>
      </div>
      <div class="container-page mt-12">
        <CalendarMockup />
      </div>
    </section>

    <!-- Agen AI -->
    <section id="agen-ai" class="section scroll-mt-16 bg-sunken">
      <div class="container-page grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div class="min-w-0 lg:col-span-6">
          <p class="eyebrow">Ramah agen AI</p>
          <h2 class="section-title">Suruh asisten AI-mu yang posting dan baca insight.</h2>
          <p class="section-lead">RinkBolt punya server MCP dan REST API, jadi agen AI seperti Claude, Hermes, Grok, atau agen buatanmu sendiri bisa langsung bekerja di workspace kamu.</p>
          <ul class="mt-6 flex flex-wrap gap-2">
            <li v-for="agent in agents" :key="agent.name" class="flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-2 pr-3.5 text-label text-ink">
              <PlatformLogo v-if="agent.logo" :name="agent.logo" class="h-5 w-5" />
              <span v-else class="grid h-5 w-5 place-items-center rounded-full bg-navy text-[10px] font-bold text-white" aria-hidden="true">{{ agent.name[0] }}</span>
              {{ agent.name }}
            </li>
          </ul>
          <ul class="mt-8 space-y-4">
            <li v-for="a in agentAbilities" :key="a" class="flex gap-3 text-body-sm text-ink">
              <Check class="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />{{ a }}
            </li>
          </ul>
          <NuxtLink to="/docs#mcp-overview" class="btn btn-secondary mt-8">Lihat cara menyambungkan <ArrowRight class="h-[18px] w-[18px]" aria-hidden="true" /></NuxtLink>
        </div>

        <div class="min-w-0 lg:col-span-6">
          <div class="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6" aria-label="Contoh percakapan dengan agen AI">
            <div class="flex items-center justify-between">
              <p class="flex items-center gap-2 text-label text-ink"><Bot class="h-4 w-4 text-brand-ink" aria-hidden="true" />Asisten AI</p>
              <p class="text-caption text-ink-subtle">Contoh percakapan</p>
            </div>
            <div class="mt-5 space-y-3">
              <p class="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-navy px-4 py-3 text-body-sm text-white">Jadwalkan video promo ini ke YouTube dan Instagram besok jam 7 malam, terus kasih tahu post mana yang paling ramai minggu ini.</p>
              <div class="max-w-[90%] rounded-2xl rounded-bl-md bg-sunken px-4 py-3 text-body-sm text-ink">
                <p>Siap. Sudah aku jadwalkan lewat RinkBolt:</p>
                <ul class="mt-2 space-y-1.5">
                  <li class="flex items-center gap-2"><PlatformLogo name="youtube" class="h-4 w-4" />YouTube · Besok 19.00</li>
                  <li class="flex items-center gap-2"><PlatformLogo name="instagram" class="h-4 w-4" />Instagram Reels · Besok 19.00</li>
                </ul>
                <p class="mt-2">Post paling ramai minggu ini: carousel "Promo akhir pekan" di Instagram, reach naik 38% dari minggu lalu.</p>
              </div>
            </div>
            <p class="mt-4 text-caption text-ink-subtle">Agen memakai alat RinkBolt seperti membuat jadwal posting, membaca insight, dan membalas komentar.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Komentar & insight Instagram/Threads -->
    <section id="komentar" class="section scroll-mt-16 border-t border-line">
      <div class="container-page">
        <div class="max-w-[40rem]">
          <p class="eyebrow">Instagram &amp; Threads</p>
          <h2 class="section-title">Komentar di post kamu, ikut masuk ke inbox.</h2>
          <p class="section-lead">Bukan cuma DM. Komentar Instagram dan Threads bisa dibalas, diatur, dan dibaca datanya dari RinkBolt.</p>
        </div>
        <ul class="mt-12 grid gap-4 sm:grid-cols-2">
          <li v-for="c in commentFeatures" :key="c.title" class="rounded-xl bg-sunken p-6 sm:p-8">
            <component :is="c.icon" class="h-6 w-6 text-brand-ink" aria-hidden="true" />
            <h3 class="mt-4 text-heading-3 text-ink">{{ c.title }}</h3>
            <p class="mt-2 text-body-sm text-ink-muted sm:text-body">{{ c.desc }}</p>
            <p v-if="c.note" class="mt-3 text-caption text-ink-subtle">{{ c.note }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Harga -->
    <section id="harga" class="section scroll-mt-16 border-t border-line">
      <div class="container-page">
        <div class="mx-auto max-w-[44rem] text-center">
          <p class="eyebrow">Harga</p>
          <h2 class="section-title">Mulai dari Rp20 ribu sebulan.</h2>
          <p class="section-lead">Semua paket sudah termasuk posting ke tiga sosmed, inbox komentar, dan insight. WhatsApp Business API resmi tersedia di paket {{ whatsappPlans }}. Coba gratis {{ trialDays }} hari dengan semua fitur paket {{ trialPlan }}, tanpa kartu kredit. Setelah {{ trialDays }} hari, pilih paket untuk lanjut.</p>
        </div>

        <ul class="mt-12 grid gap-5 lg:grid-cols-3">
          <li v-for="plan in plans" :key="plan.name" class="relative flex flex-col rounded-xl border p-6 sm:p-8" :class="plan.popular ? 'border-brand bg-brand-soft' : 'border-line bg-white'">
            <span v-if="plan.popular" class="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-caption font-semibold text-white">Paling dipilih</span>
            <h3 class="text-heading-3 text-ink">{{ plan.name }}</h3>
            <p class="mt-1 text-body-sm text-ink-muted">{{ plan.for }}</p>
            <p class="mt-6 flex items-baseline gap-1 text-ink">
              <span class="text-display-lg">{{ plan.price }}</span>
              <span class="text-body-sm text-ink-muted">/bulan</span>
            </p>
            <ul class="mt-6 flex-1 space-y-3">
              <li v-for="item in plan.items" :key="item" class="flex gap-3 text-body-sm text-ink">
                <Check class="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />{{ item }}
              </li>
            </ul>
            <a :href="SIGNUP_URL" class="btn mt-8" :class="plan.popular ? 'btn-primary' : 'btn-outline'">Coba gratis {{ trialDays }} hari</a>
          </li>
        </ul>

        <div class="mt-8 flex gap-4 rounded-xl bg-sunken p-6 sm:p-8">
          <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white"><PlatformLogo name="whatsapp" class="h-6 w-6" /></span>
          <div>
            <h3 class="text-body font-semibold text-ink">Biaya pesan WhatsApp dibayar langsung ke Meta</h3>
            <p class="mt-1 text-body-sm text-ink-muted">RinkBolt adalah platform jalur resmi WhatsApp Business API. Harga paket di atas adalah biaya pakai RinkBolt. Pesan WhatsApp yang dikenai biaya, seperti broadcast promo dan notifikasi lewat template, ditagih Meta per pesan ke akun bisnis Meta milikmu sesuai tarif resmi Meta. Membalas pelanggan yang chat duluan dalam 24 jam umumnya tidak dikenai biaya.</p>
            <a href="https://developers.facebook.com/docs/whatsapp/pricing" target="_blank" rel="noopener noreferrer" class="mt-3 inline-flex items-center gap-1 text-label text-brand-ink hover:underline">Lihat tarif resmi Meta <ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>

    <!-- Cara mulai -->
    <section class="section bg-sunken">
      <div class="container-page">
        <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div class="max-w-[40rem]">
            <p class="eyebrow">Cara mulai</p>
            <h2 class="section-title">Siap jalan dalam tiga langkah.</h2>
            <p class="section-lead">Tim kami dampingi dari verifikasi nomor sampai kampanye pertama terkirim.</p>
          </div>
          <a :href="SIGNUP_URL" class="btn btn-secondary self-start md:self-auto">Buat akun</a>
        </div>
        <ol class="mt-12 grid gap-8 md:grid-cols-3">
          <li v-for="(step, i) in steps" :key="step.title" class="border-t-2 border-navy pt-6">
            <span class="text-heading-1 tabular-nums text-brand-hover">0{{ i + 1 }}</span>
            <h3 class="mt-4 text-heading-3 text-ink">{{ step.title }}</h3>
            <p class="mt-2 text-body-sm text-ink-muted">{{ step.desc }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Developer (pita navy) -->
    <section class="on-dark section bg-navy text-white">
      <div class="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p class="text-overline uppercase text-brand">Untuk developer</p>
          <h2 class="mt-3 text-[clamp(1.75rem,4.4vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em]">Sambungkan ke sistemmu lewat REST API dan webhook.</h2>
          <p class="mt-3 max-w-[36rem] text-body-lg text-white/80">Kirim pesan dari backend, terima pesan masuk dan status pengiriman secara real-time. API key berbasis scope, webhook bertanda tangan HMAC.</p>
          <NuxtLink to="/docs" class="btn btn-on-dark mt-8">Baca dokumentasi <ArrowRight class="h-[18px] w-[18px]" aria-hidden="true" /></NuxtLink>
        </div>
        <pre class="overflow-x-auto rounded-xl border border-white/10 bg-navy-deep p-6 text-[13px] leading-6 text-white/85"><code><span class="text-brand">curl</span> -X POST https://api.rinkbolt.web.id/api/v1/messages \
  -H <span class="text-brand-ink-dark">"Authorization: Bearer $RINKBOLT_API_KEY"</span> \
  -H <span class="text-brand-ink-dark">"Content-Type: application/json"</span> \
  -d <span class="text-brand-ink-dark">'{
    "from": "wzp_abc123",
    "to": "628123456789",
    "content": { "type": "text", "text": "Pesananmu sudah dikirim" }
  }'</span></code></pre>
      </div>
    </section>

    <!-- Ajakan akhir -->
    <section class="section">
      <div class="container-page text-center">
        <h2 class="mx-auto max-w-[48rem] text-[clamp(1.75rem,4.4vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink">Pelanggan lagi nunggu balasanmu.</h2>
        <p class="mx-auto mt-4 max-w-[36rem] text-body-lg text-ink-muted">Coba semua fitur paket {{ trialPlan }} gratis selama {{ trialDays }} hari, atau ngobrol dulu sama tim kami soal kebutuhan bisnismu.</p>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a :href="SIGNUP_URL" class="btn btn-primary">Coba gratis {{ trialDays }} hari</a>
          <a :href="WHATSAPP_URL" target="_blank" rel="noopener noreferrer" class="btn btn-outline"><MessageCircle class="h-[18px] w-[18px]" aria-hidden="true" /> Diskusi via WhatsApp</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, BarChart3, Bot, CalendarClock, CalendarDays, Check, EyeOff, Images, Inbox, LayoutTemplate, MessageCircle, MessagesSquare, Send, Users, Webhook, Zap } from 'lucide-vue-next'
import { SIGNUP_URL, WHATSAPP_URL } from '~/utils/links'

useSeoMeta({
  title: 'RinkBolt — Inbox WhatsApp & Instagram plus posting otomatis ke Instagram, Threads & YouTube',
  description: 'Balas chat WhatsApp, Instagram, dan Threads bareng tim, kirim broadcast, jadwalkan posting ke Instagram, Threads, dan YouTube, dan lihat insight-nya dari satu workspace.',
  ogTitle: 'RinkBolt — Semua chat pelanggan, satu inbox',
  ogDescription: 'Inbox bersama, broadcast, posting terjadwal ke Instagram, Threads, dan YouTube, dan insight di atas jalur resmi Meta.',
})

const heroPoints = ['Jalur resmi Meta', 'Nomor tetap milikmu', 'Siap dipakai agen AI', 'Didampingi tim lokal']
const socials = ['instagram', 'threads', 'youtube'] as const
const allPlatforms = ['whatsapp', 'instagram', 'threads', 'tiktok', 'youtube'] as const
const platformLabel = { whatsapp: 'WhatsApp', instagram: 'Instagram', threads: 'Threads', tiktok: 'TikTok', youtube: 'YouTube' } as const
// Posisi logo melayang di langit hero (desktop); TikTok belum ditampilkan sampai audit TikTok lolos.
const heroLogos = [
  { name: 'whatsapp', style: 'left: 9%; top: 14%; animation-delay: 0s' },
  { name: 'instagram', style: 'left: 17%; top: 34%; animation-delay: -1.2s' },
  { name: 'threads', style: 'right: 16%; top: 12%; animation-delay: -2.1s' },
  { name: 'youtube', style: 'right: 9%; top: 31%; animation-delay: -0.6s' },
] as const
const heroSchedule = [
  { name: 'instagram', title: 'Promo akhir pekan', time: '19.00' },
  { name: 'threads', title: 'Utas tips memilih paket', time: '20.30' },
  { name: 'youtube', title: 'Behind the scene', time: '21.00' },
] as const

const features = [
  { icon: Inbox, title: 'Inbox bersama', desc: 'Satu kotak masuk untuk WhatsApp, Instagram, dan Threads. Bagi percakapan ke anggota tim tanpa saling tumpang tindih.' },
  { icon: Users, title: 'Kontak & segmen', desc: 'Impor, beri label, dan kelompokkan pelanggan supaya pesan sampai ke orang yang tepat.' },
  { icon: LayoutTemplate, title: 'Template pesan', desc: 'Kelola template teks, gambar, dokumen, dan video yang sudah disetujui Meta.' },
  { icon: CalendarClock, title: 'Posting ke 3 sosmed', desc: 'Jadwalkan foto, video, dan utas ke Instagram, Threads, dan YouTube, lalu pantau insight-nya. TikTok segera hadir. Lihat bagian Posting otomatis di bawah.' },
  { icon: Webhook, title: 'API & webhook', desc: 'Sambungkan toko online, ERP, atau aplikasi internalmu.' },
]

const postingFeatures = [
  { icon: Send, title: 'Satu form, tiga platform', desc: 'Foto, carousel, dan Reels ke Instagram; postingan dan utas ke Threads; video ke YouTube. TikTok segera hadir. Jadwalkan jam tayangnya atau terbitkan saat itu juga.' },
  { icon: CalendarDays, title: 'Kalender konten', desc: 'Lihat semua jadwal per hari dalam satu kalender, geser kalau rencana berubah.' },
  { icon: Images, title: 'Media sekali unggah', desc: 'Simpan foto dan video di Media, lengkap dengan thumbnail, lalu pakai lagi untuk postingan berikutnya.' },
  { icon: BarChart3, title: 'Tarik insight otomatis', desc: 'Reach, views, likes, dan komentar tiap post dikumpulkan sendiri. Kelihatan post terbaik dan jam terbaik, plus ringkasan ke email tiap Senin.' },
  { icon: Bot, title: 'Bisa disuruh asisten AI', desc: 'Sambungkan lewat API atau MCP supaya asisten AI dan sistemmu bisa membuat jadwal posting dan membaca insight tanpa buka dashboard.' },
]


const agents = [
  { name: 'Claude', logo: 'claude' },
  { name: 'Hermes' },
  { name: 'Grok' },
  { name: 'Agen MCP lainnya', logo: 'mcp' },
] as const
const agentAbilities = [
  'Membuat dan membatalkan jadwal posting ke Instagram, Threads, dan YouTube, termasuk utas Threads.',
  'Mengunggah media, memasang thumbnail YouTube, dan membaca daftar postingan.',
  'Membaca insight akun dan tiap postingan untuk bikin laporan.',
  'Membaca dan membalas komentar di inbox Engagement.',
  'Mengirim pesan WhatsApp dan menerima pesan masuk lewat REST API dan webhook.',
]

const commentFeatures = [
  { icon: MessagesSquare, title: 'Inbox komentar', desc: 'Komentar di post Instagram dan Threads masuk seketika. Baca dan balas semuanya dari satu tempat, tanpa buka aplikasinya satu per satu.' },
  { icon: Zap, title: 'Aturan Komentar', desc: 'Atur kata kunci, misalnya INFO. Komentar yang memuatnya otomatis dibalas lewat DM Instagram, dibalas publik, disembunyikan, atau kontaknya diberi label.', note: 'Satu DM per komentar, sesuai aturan Meta.' },
  { icon: EyeOff, title: 'Moderasi', desc: 'Komentar spam atau menyinggung bisa disembunyikan atau dihapus langsung dari RinkBolt.' },
  { icon: BarChart3, title: 'Insights', desc: 'Lihat post terbaik, jam terbaik untuk posting (heatmap dalam WIB), dan perbandingan minggu ini dengan minggu lalu. Ringkasannya dikirim ke emailmu tiap Senin pagi.' },
]

const fallbackPlans = [
  {
    name: 'Hemat', price: 'Rp20rb', for: 'Untuk usaha atau kreator yang dikelola sendiri.', popular: false,
    items: ['1 anggota tim', 'Posting ke Instagram, Threads, dan YouTube', 'Posting 3 kali per hari per platform', 'YouTube 1 video per hari', 'Inbox komentar dan DM Instagram & Threads', '1 Aturan Komentar', 'Insight dan email ringkasan mingguan'],
  },
  {
    name: 'Pro', price: 'Rp35rb', for: 'Untuk toko dengan tim kecil yang membalas bergantian.', popular: true,
    items: ['3 anggota tim', 'Semua di paket Hemat', 'Posting 10 kali per hari per platform', 'YouTube 2 video per hari', '5 Aturan Komentar', 'Utas Threads dan kalender konten'],
  },
  {
    name: 'Bisnis', price: 'Rp50rb', for: 'Untuk brand atau agensi yang mengelola banyak konten.', popular: false,
    items: ['10 anggota tim', 'Semua di paket Pro', 'WhatsApp Business API resmi: inbox, broadcast, dan otomasi chat', 'Posting 20 kali per hari per platform', 'YouTube 3 video per hari', 'Aturan Komentar tanpa batas', 'REST API, webhook, dan MCP untuk asisten AI'],
  },
]

// Harga dari Admin RinkBolt; bila API tidak terjangkau, pakai fallbackPlans di atas.
const { data: livePlans } = await useFetch('/api/plans')

const rupiah = (cents: number) => {
  const value = Math.round(cents / 100)
  return value % 1000 === 0 && value >= 1000 ? `Rp${value / 1000}rb` : `Rp${value.toLocaleString('id-ID')}`
}

const limitLine = (n: number | null | undefined, one: (v: number) => string, unlimited: string) =>
  n === null ? unlimited : typeof n === 'number' ? one(n) : null

function itemsFromLimits(l: Record<string, number | null>) {
  const posts = l.instagramPostsPerDay
  return [
    limitLine(l.teamMembers, v => `${v} anggota tim`, 'Anggota tim tanpa batas'),
    l.whatsapp ? 'WhatsApp Business API resmi: inbox dan broadcast' : null,
    'Inbox komentar dan DM Instagram & Threads',
    limitLine(posts, v => `Posting ${v} kali per hari per platform`, 'Posting tanpa batas harian'),
    limitLine(l.youtubePostsPerDay, v => `YouTube ${v} video per hari`, 'YouTube tanpa batas harian'),
    limitLine(l.commentRules, v => `${v} Aturan Komentar`, 'Aturan Komentar tanpa batas'),
  ].filter((x): x is string => Boolean(x))
}

const plans = computed(() => {
  const live = livePlans.value
  if (!live?.length) return fallbackPlans
  return live.map(p => ({
    name: p.name,
    price: rupiah(p.priceMonthly),
    for: p.description ?? '',
    popular: p.popular,
    items: p.highlights.length ? p.highlights : itemsFromLimits({ ...p.limits, whatsapp: p.whatsapp ? 1 : 0 }),
  }))
})

// Masa coba memakai paket berbayar dengan urutan tertinggi, sama seperti core (startTrial).
const trialSource = computed(() =>
  (livePlans.value ?? []).filter(p => p.priceMonthly > 0).sort((a, b) => b.sort - a.sort || b.priceMonthly - a.priceMonthly)[0],
)
const trialDays = computed(() => trialSource.value?.trialDays ?? 3)
const trialPlan = computed(() => trialSource.value?.name ?? 'Bisnis')
const whatsappPlans = computed(() =>
  (livePlans.value ?? []).filter(p => p.whatsapp).map(p => p.name).join(' dan ') || 'Bisnis',
)

const steps = [
  { title: 'Daftar dan buat workspace', desc: 'Bikin akun RinkBolt lalu undang anggota tim yang ikut membalas chat.' },
  { title: 'Hubungkan nomor dan akun', desc: 'Sambungkan nomor WhatsApp Business serta akun Instagram, Threads, atau YouTube lewat jalur resmi tiap platform.' },
  { title: 'Kirim kampanye pertama', desc: 'Pilih template, tentukan audiens, lalu pantau terkirim, dibaca, dan dibalas.' },
]
</script>
