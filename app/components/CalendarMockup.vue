<template>
  <div class="overflow-hidden rounded-xl border border-line bg-white shadow-lg" role="img" aria-label="Contoh kalender konten mingguan berisi jadwal posting ke Instagram, Threads, TikTok, dan YouTube">
    <div class="flex items-center justify-between border-b border-line px-4 py-3">
      <p class="flex items-center gap-2 text-label text-ink"><CalendarDays class="h-4 w-4 text-brand-ink" aria-hidden="true" />Kalender konten</p>
      <p class="text-caption text-ink-subtle">8–14 Des · Contoh tampilan</p>
    </div>
    <div class="overflow-x-auto">
      <div class="grid min-w-[36rem] grid-cols-7 divide-x divide-line">
        <div v-for="day in days" :key="day.label" class="min-h-[13rem] p-2" :class="day.today && 'bg-brand-soft/60'">
          <p class="mb-2 flex items-baseline justify-between px-1">
            <span class="text-caption font-semibold text-ink-muted">{{ day.label }}</span>
            <span class="text-caption tabular-nums" :class="day.today ? 'rounded-full bg-brand px-1.5 text-white' : 'text-ink-subtle'">{{ day.date }}</span>
          </p>
          <ul class="space-y-1.5">
            <li v-for="post in day.posts" :key="post.title" class="rounded-md border border-line bg-white p-1.5 shadow-sm">
              <span class="flex items-center gap-1.5">
                <PlatformLogo :name="post.platform" class="h-3.5 w-3.5 shrink-0" />
                <span class="text-[10px] font-semibold tabular-nums text-ink-subtle">{{ post.time }}</span>
              </span>
              <span class="mt-1 block truncate text-[11px] font-medium leading-tight text-ink">{{ post.title }}</span>
              <span class="mt-1 block text-[10px] font-semibold" :class="post.done ? 'text-success' : 'text-brand-ink'">{{ post.done ? 'Terbit' : 'Terjadwal' }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CalendarDays } from 'lucide-vue-next'

type Platform = 'instagram' | 'threads' | 'tiktok' | 'youtube'
interface Post { platform: Platform, time: string, title: string, done?: boolean }

const days: { label: string, date: number, today?: boolean, posts: Post[] }[] = [
  { label: 'Sen', date: 8, posts: [{ platform: 'instagram', time: '09.00', title: 'Menu minggu ini', done: true }, { platform: 'threads', time: '12.00', title: 'Tanya jawab', done: true }] },
  { label: 'Sel', date: 9, posts: [{ platform: 'youtube', time: '19.00', title: 'Behind the scene', done: true }] },
  { label: 'Rab', date: 10, today: true, posts: [{ platform: 'youtube', time: '16.00', title: 'Review produk' }, { platform: 'instagram', time: '19.00', title: 'Reels promo' }] },
  { label: 'Kam', date: 11, posts: [{ platform: 'threads', time: '08.30', title: 'Utas tips (4)' }] },
  { label: 'Jum', date: 12, posts: [{ platform: 'instagram', time: '19.00', title: 'Carousel diskon' }, { platform: 'threads', time: '20.00', title: 'Tren minggu ini' }] },
  { label: 'Sab', date: 13, posts: [{ platform: 'youtube', time: '10.00', title: 'Tutorial singkat' }] },
  { label: 'Min', date: 14, posts: [{ platform: 'threads', time: '19.00', title: 'Rekap mingguan' }] },
]
</script>
