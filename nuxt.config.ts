// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },

    vite: {
        optimizeDeps: {
            include: ['@vue/devtools-core', '@vue/devtools-kit']
        }
    },

    modules: ['@nuxt/eslint', '@nuxt/ui', '@pinia/nuxt', '@nuxt/image', '@vueuse/nuxt'],
    css: ['~/assets/css/main.css'],
    typescript: {
        strict: true,
        typeCheck: false
    }
})
