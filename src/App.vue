<script setup lang="ts">
import { VVButton, VVBtnSize, VVBtnType } from './components/VVButton'
</script>

<template>
  <main class="playground">
    <h1>Vue Verse DS</h1>
    <p>Playground smoke test for package components.</p>

    <section class="row">
      <VVButton label="Primary" :type="VVBtnType.Primary" />
      <VVButton label="Secondary" :type="VVBtnType.Secondary" />
      <VVButton label="Outline" :type="VVBtnType.Outline" />
      <VVButton label="Text" :type="VVBtnType.Text" />
      <VVButton label="Danger" :type="VVBtnType.Danger" />
    </section>

    <section class="row">
      <VVButton label="Small" :size="VVBtnSize.Small" />
      <VVButton label="Medium" :size="VVBtnSize.Medium" />
      <VVButton label="Large" :size="VVBtnSize.Large" />
      <VVButton label="Disabled" disabled />
    </section>
  </main>
</template>

<style scoped>
.playground {
  max-width: 48rem;
  margin: 2rem auto;
  padding: 0 1.25rem;
  font-family:
    'Segoe UI',
    system-ui,
    -apple-system,
    sans-serif;
  color: #1a2b4a;
}

h1 {
  margin: 0 0 0.5rem;
  font-size: 1.75rem;
}

p {
  margin: 0 0 1.5rem;
  color: #5a6b85;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}
</style>
