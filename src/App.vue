<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-50 bg-gray-900/90 backdrop-blur border-b border-gray-800">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 shrink-0">
          <span class="text-green-400 font-black text-xl tracking-tight">Renda Fixa</span>
          <span class="text-gray-500 text-sm hidden sm:block">{{ paisAtual.subtitle }}</span>
        </RouterLink>

        <!-- Nav + bandeiras -->
        <div class="flex items-center gap-1 sm:gap-2">
          <!-- Links de navegação -->
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
            :class="$route.path === link.to
              ? 'bg-green-900/50 text-green-400'
              : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800'"
          >
            {{ link.label }}
          </RouterLink>

          <!-- Separador -->
          <div class="w-px h-6 bg-gray-700 mx-1 hidden sm:block"></div>

          <!-- Seletor de país (bandeiras) -->
          <div class="flex items-center gap-0.5 bg-gray-800/60 border border-gray-700 rounded-xl p-1">
            <button
              v-for="(config, code) in PAISES"
              :key="code"
              @click="setPais(code)"
              :title="config.nome"
              class="px-2 py-1 rounded-lg text-lg leading-none transition-all duration-200"
              :class="pais === code
                ? 'bg-gray-700 ring-1 ring-gray-500'
                : 'opacity-40 hover:opacity-80 hover:bg-gray-700/50'"
            >
              {{ config.flag }}
            </button>
          </div>
        </div>

      </nav>
    </header>

    <main class="flex-1">
      <RouterView />
    </main>

    <footer class="border-t border-gray-800 py-6 text-center text-xs text-gray-600 px-4">
      {{ paisAtual.footer }}
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { usePais, PAISES } from './composables/usePais.js'

const { pais, paisAtual, setPais } = usePais()
const route = useRoute()

const links = computed(() => [
  { to: '/',           label: paisAtual.value.nav.home },
  { to: '/calculadora',label: paisAtual.value.nav.calc },
  { to: '/produtos',   label: paisAtual.value.nav.prod },
])
</script>
