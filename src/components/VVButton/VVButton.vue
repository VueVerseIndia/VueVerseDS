<script setup lang="ts">
import { computed } from 'vue'
import { VVBtnSize, VVBtnType, type VVButtonProps } from './types'

const props = withDefaults(defineProps<VVButtonProps>(), {
  type: VVBtnType.Primary,
  size: VVBtnSize.Medium,
  disabled: false,
  label: '',
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const classes = computed(() => [
  'vv-btn',
  `vv-btn--${props.type}`,
  `vv-btn--${props.size}`,
  { 'vv-btn--disabled': props.disabled },
])

function onClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    type="button"
    :class="classes"
    :disabled="disabled"
    :aria-disabled="disabled || undefined"
    @click="onClick"
  >
    <slot>{{ label }}</slot>
  </button>
</template>
<style scoped>
.vv-btn {
  --vv-btn-bg: #1a5cff;
  --vv-btn-bg-hover: #0f4ae0;
  --vv-btn-color: #ffffff;
  --vv-btn-border: transparent;
  --vv-btn-radius: 8px;
  --vv-btn-pad-y: 0.5rem;
  --vv-btn-pad-x: 1rem;
  --vv-btn-font-size: 0.9375rem;
  --vv-btn-line-height: 1.25;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin: 0;
  padding: var(--vv-btn-pad-y) var(--vv-btn-pad-x);
  border: 1px solid var(--vv-btn-border);
  border-radius: var(--vv-btn-radius);
  background-color: var(--vv-btn-bg);
  color: var(--vv-btn-color);
  font-family: inherit;
  font-size: var(--vv-btn-font-size);
  font-weight: 600;
  line-height: var(--vv-btn-line-height);
  letter-spacing: 0.01em;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease,
    opacity 0.15s ease;
}

.vv-btn:hover:not(:disabled) {
  background-color: var(--vv-btn-bg-hover);
}

.vv-btn:focus-visible {
  outline: 2px solid #1a5cff;
  outline-offset: 2px;
}

.vv-btn--sm {
  --vv-btn-pad-y: 0.3125rem;
  --vv-btn-pad-x: 0.75rem;
  --vv-btn-font-size: 0.8125rem;
}

.vv-btn--md {
  --vv-btn-pad-y: 0.5rem;
  --vv-btn-pad-x: 1rem;
  --vv-btn-font-size: 0.9375rem;
}

.vv-btn--lg {
  --vv-btn-pad-y: 0.75rem;
  --vv-btn-pad-x: 1.25rem;
  --vv-btn-font-size: 1.0625rem;
}

.vv-btn--primary {
  --vv-btn-bg: #1a5cff;
  --vv-btn-bg-hover: #0f4ae0;
  --vv-btn-color: #ffffff;
  --vv-btn-border: transparent;
}

.vv-btn--secondary {
  --vv-btn-bg: #e8edf7;
  --vv-btn-bg-hover: #d7e0f0;
  --vv-btn-color: #1a2b4a;
  --vv-btn-border: transparent;
}

.vv-btn--outline {
  --vv-btn-bg: transparent;
  --vv-btn-bg-hover: #eef3ff;
  --vv-btn-color: #1a5cff;
  --vv-btn-border: #1a5cff;
}

.vv-btn--text {
  --vv-btn-bg: transparent;
  --vv-btn-bg-hover: #eef3ff;
  --vv-btn-color: #1a5cff;
  --vv-btn-border: transparent;
}

.vv-btn--danger {
  --vv-btn-bg: #e72012;
  --vv-btn-bg-hover: #e02f23;
  --vv-btn-color: #ffffff;
  --vv-btn-border: transparent;
}

.vv-btn--disabled,
.vv-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

