<script setup lang="ts">
defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'confirm'): void;
}>();
</script>

<template>
  <Teleport to="body"> 
    <div v-if="open" class="modal-overlay" @click.self="$emit('close')"> 
      <div class="modal-content">
        <div class="icon-warning">!</div>
        
        <slot></slot> 
        
        <div class="actions">
          <button class="btn-cancel" @click="$emit('close')">ОЙОЙ Я ошибся!</button>
          <button class="btn-confirm" @click="$emit('confirm')">Я уверен, ведь я крут!</button> 
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content {
  background: white;
  color: gray;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  min-width: 300px;
}

.icon-warning {
  color: orange;
  font-size: 40px;
  margin-bottom: 10px;
  border: 2px solid orange; 
  border-radius: 50%;
  width: 50px;
  height: 50px;
  line-height: 45px;
  margin: 0 auto;
}

.actions {
    margin-top: 20px;
    display: flex;
    justify-content: center;
    gap: 10px; 
}

.btn-cancel {
    background: gray;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
}

.btn-confirm {
    background: #0c66c7;
    color: white;
    border: none;   
    padding: 8px 16px;
    border-radius: 4px;
}
</style>