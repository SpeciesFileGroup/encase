<template>
  <TresMesh>
    <TresMeshPhysicalMaterial v-bind="ATTRIBUTES" />
    <TresBoxGeometry :args="boxSize" />
  </TresMesh>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Props = {
  size: [x: number, y: number, z: number]
  padding: number
  itemSize: number
}

const ATTRIBUTES = {
  transparent: true,
  opacity: 0.25,
  roughness: 0.1,
  metalness: 0.2,
  ior: 1.5,
  clearcoat: 1,
  clearcoatRoughness: 0.1
}

const props = defineProps<Props>()

const boxSize = computed<[number, number, number]>(() => {
  const [x, y, z] = props.size

  return [addPadding(x), addPadding(y), addPadding(z)]
})

function addPadding(coordinate: number): number {
  return coordinate + (props.padding * coordinate) / props.itemSize
}
</script>
