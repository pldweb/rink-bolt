<template>
  <div class="rounded-xl border border-line bg-white p-5 shadow-lg" role="img" aria-label="Contoh insight: reach naik 38 persen, grafik reach 7 hari, post terbaik, dan jam terbaik posting Kamis pukul 19.00">
    <div class="flex items-center justify-between">
      <p class="flex items-center gap-2 text-label text-ink"><BarChart3 class="h-4 w-4 text-brand-ink" aria-hidden="true" />Insight minggu ini</p>
      <p class="text-caption text-ink-subtle">Contoh tampilan</p>
    </div>

    <div class="mt-4 grid grid-cols-3 gap-2">
      <div v-for="kpi in kpis" :key="kpi.label" class="rounded-lg bg-sunken p-3">
        <p class="text-[11px] font-medium text-ink-muted">{{ kpi.label }}</p>
        <p class="mt-1 text-heading-3 tabular-nums text-ink">{{ kpi.value }}</p>
        <p class="text-[11px] font-semibold text-success">▲ {{ kpi.change }}</p>
      </div>
    </div>

    <div class="mt-4">
      <p class="text-caption font-semibold text-ink-muted">Reach 7 hari</p>
      <div class="mt-2 flex h-24 items-end gap-2" aria-hidden="true">
        <div v-for="(bar, i) in bars" :key="i" class="flex flex-1 flex-col items-center gap-1">
          <div class="w-full rounded-t-md" :class="i === 4 ? 'bg-brand' : 'bg-navy/80'" :style="{ height: `${Math.round(bar * 0.76)}px` }" />
          <span class="text-[10px] text-ink-subtle">{{ dayLabels[i] }}</span>
        </div>
      </div>
    </div>

    <div class="mt-4 flex items-center gap-3 rounded-lg border border-line p-3">
      <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sunken"><PlatformLogo name="instagram" class="h-4 w-4" /></span>
      <span class="min-w-0 flex-1">
        <span class="block text-[11px] font-medium text-ink-muted">Post terbaik</span>
        <span class="block truncate text-body-sm font-semibold text-ink">Carousel diskon akhir pekan</span>
      </span>
      <span class="shrink-0 text-body-sm font-semibold tabular-nums text-ink">12,4 rb</span>
    </div>

    <div class="mt-4">
      <p class="flex items-center justify-between text-caption font-semibold text-ink-muted">
        <span>Jam terbaik (WIB)</span><span class="text-brand-ink">Kamis 19.00</span>
      </p>
      <div class="mt-2 grid grid-cols-8 gap-1" aria-hidden="true">
        <span />
        <span v-for="d in dayLabels" :key="d" class="text-center text-[10px] text-ink-subtle">{{ d }}</span>
        <template v-for="(row, r) in heat" :key="r">
          <span class="text-[10px] leading-4 text-ink-subtle">{{ heatRows[r] }}</span>
          <span v-for="(v, c) in row" :key="c" class="h-4 rounded-sm" :class="shade(v)" />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BarChart3 } from 'lucide-vue-next'

const kpis = [
  { label: 'Reach', value: '48,2 rb', change: '38%' },
  { label: 'Views', value: '91,7 rb', change: '22%' },
  { label: 'Interaksi', value: '3,1 rb', change: '15%' },
]
const bars = [42, 55, 48, 63, 92, 71, 58]
const dayLabels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
const heatRows = ['09', '12', '16', '19']
// Columns are Monday..Sunday; values 0–4 map to tint strength.
const heat = [
  [1, 1, 2, 1, 1, 2, 1],
  [2, 1, 1, 2, 2, 1, 1],
  [1, 2, 2, 2, 1, 3, 2],
  [2, 3, 2, 4, 3, 3, 2],
]
const shade = (v: number) => ['bg-sunken', 'bg-brand/20', 'bg-brand/40', 'bg-brand/70', 'bg-brand'][v]
</script>
