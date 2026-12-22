<template>
  <TresOrbitControls
    v-if="camera.activeCamera.value && renderer.instance"
    ref="controlsRef"
    :enablePan="false"
    :args="[camera.activeCamera.value, renderer.instance.domElement]"
  />
</template>

<script setup lang="ts">
import { onUnmounted, watch, ref } from 'vue'
import { useTresContext, useLoop } from '@tresjs/core'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

const { camera, renderer, extend, controls } = useTresContext()

const controlsRef = ref<OrbitControls | null>(null)

extend({ OrbitControls })

watch(controlsRef, (value) => {
  if (value) {
    controls.value = value
  } else {
    controls.value = null
  }
})

const { onBeforeRender } = useLoop()

onBeforeRender(() => {
  if (controlsRef.value) {
    controlsRef.value.update()
  }
})

onUnmounted(() => {
  if (controlsRef.value) {
    controlsRef.value.dispose()
  }
})

defineExpose({ value: controlsRef })
</script>
