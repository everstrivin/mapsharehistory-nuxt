<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import maplibregl from 'maplibre-gl'


const container = ref<HTMLDivElement | null>(null)
let map: maplibregl.Map | null = null


onMounted(() => {
if (!container.value) return
map = new maplibregl.Map({
container: container.value,
style: 'https://demotiles.maplibre.org/style.json',
center: [-114.06, 51.05],
zoom: 9,
attributionControl: true,
})


// Example marker
new maplibregl.Marker().setLngLat([-114.06, 51.05]).addTo(map)
})


onBeforeUnmount(() => { map?.remove() })
</script>


<template>
<div ref="container" class="h-[70vh] w-full rounded-2xl shadow border" />
</template>