// Paket harga dari Admin RinkBolt (billing.publicPlans). Bila API gagal, halaman memakai isi statis.
export interface PublicPlan {
  name: string
  description: string | null
  priceMonthly: number
  priceYearly: number
  sort: number
  popular: boolean
  whatsapp: boolean
  /** Lama masa coba (hari); berlaku pada paket berbayar dengan urutan tertinggi. */
  trialDays?: number
  highlights: string[]
  limits: Record<string, number | null>
}

export default defineCachedEventHandler(async (event) => {
  const { brandingApi } = useRuntimeConfig(event)
  try {
    const res = await $fetch<{ result: { data: PublicPlan[] } }>(
      `${brandingApi}/api/trpc/billing.publicPlans`,
      { timeout: 3000 },
    )
    const plans = res.result.data
    return Array.isArray(plans) && plans.length ? plans : null
  } catch (err) {
    console.warn('[plans] pakai isi statis:', err)
    return null
  }
}, {
  // ponytail: perubahan harga di Admin tampil paling lambat 5 menit kemudian.
  maxAge: 300,
  name: 'public-plans',
})
