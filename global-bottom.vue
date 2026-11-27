<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentSlideNo, currentSlideRoute } = useNav()

// Fuera de portada e índice (allí la barra sobra)
const alias = computed(() => (currentSlideRoute.value as any)?.meta?.slide?.frontmatter?.routeAlias)
const visible = computed(() => currentSlideNo.value > 1 && alias.value !== 'indice')
</script>

<template>
  <footer v-if="visible" class="ini-bottombar">
    <Link to="indice">Índice</Link>
    <Link to="contacto">Contacto</Link>
  </footer>
</template>
