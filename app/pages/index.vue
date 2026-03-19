<template>
    <div>
        <h1>Index page</h1>
        <UContainer class="py-10">
            <UCard>
                <template #header>
                    <h1 class="text-2xl font-bold text-gray-800">套件整合測試</h1>
                </template>

                <div class="space-y-6">
                    <div>
                        <h2 class="mb-2 text-lg font-semibold">1. Nuxt Image 測試：</h2>
                        <NuxtImg
                            src="https://picsum.photos/600/200"
                            alt="測試圖片"
                            class="rounded-lg shadow-md"
                            width="600"
                            height="200"
                        />
                    </div>

                    <div class="flex items-center gap-4">
                        <h2 class="text-lg font-semibold">2. Nuxt UI 元件：</h2>
                        <UBadge color="neutral" variant="subtle">UI 運作正常</UBadge>
                        <UButton icon="i-heroicons-sparkles" color="primary">
                            這是一個 UButton
                        </UButton>
                    </div>

                    <div class="flex items-center gap-4">
                        <h2 class="text-lg font-semibold">3. Pinia 測試：</h2>
                        <span class="text-xl font-bold text-blue-600"
                            >目前數字：{{ counterStore.count }}</span
                        >
                        <UButton color="neutral" @click="counterStore.increment()">
                            點我 +1
                        </UButton>
                    </div>
                </div>
            </UCard>
        </UContainer>

        <div>pos: {{ x }}, {{ y }}</div>
    </div>
</template>

<script setup lang="ts">
const counterStore = useCounterStore()
const { x, y } = useMouse()
</script>
