<script setup>
import { ref } from 'vue'

const count = ref(0)

// task 6 for amount
const props = defineProps(['amount'])

// task 8 with 'button-clicked'
const emit = defineEmits(['button-clicked'])

const onClick = () => {
  count.value += props.amount
  emit('button-clicked', count.value)
}
</script>

<template>
  <div style="border: 1px solid black; padding: 10px; margin: 5px;">
    <div>Points: {{ count }}</div>
    
    <div @click="onClick" style="display: inline-block;">
      <slot /> 
    </div>
  </div>
</template>