// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },typescript: { strict: true },
  css: ['~/assets/tailwind.css', 'maplibre-gl/dist/maplibre-gl.css'],
  runtimeConfig: {
  // server-only
  SUPABASE_URL: '',
  SUPABASE_SERVICE_ROLE_KEY: '',
  public: {
  SUPABASE_URL: process.env.NUXT_PUBLIC_SUPABASE_URL || '',
  SUPABASE_ANON_KEY: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY || ''
}
},

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@nuxt/ui'
  ]
})