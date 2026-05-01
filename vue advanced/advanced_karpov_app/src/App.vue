<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useTasks, type Task } from './composables/tasks';
import Popup from './components/Popup.vue';

const { tasks, fetchTasks, addTask, toggleTask, deleteTask } = useTasks();

const newTaskTitle = ref('');
const isPopupOpen = ref(false);
const taskToDelete = ref<number | string | null>(null);

onMounted(() => {
  fetchTasks();
});

const handleAdd = () => {
  if (newTaskTitle.value.trim()) {
    addTask(newTaskTitle.value);
    newTaskTitle.value = '';
  }
};

const requestDelete = (id: number | string) => {
  taskToDelete.value = id;
  isPopupOpen.value = true;
};

const confirmDelete = () => {
  if (taskToDelete.value !== null) {
    deleteTask(taskToDelete.value);
  }
  isPopupOpen.value = false;
  taskToDelete.value = null;
};
</script>

<template>
  <div class="todo-app">
    <h1>TO DO штука</h1> 
    
    <div class="input-group">
      <input v-model="newTaskTitle" @keyup.enter="handleAdd" placeholder="Новая таска фор ю" /> 
      <button class="btn-add" @click="handleAdd">Добавить!</button> 
    </div>

    <TransitionGroup name="list" tag="ul" class="task-list"> 
      <li v-for="task in tasks" :key="task.id" class="task-item"> 
        <label>
          <input type="checkbox" :checked="task.completed" @change="toggleTask(task)" />
          <span :class="{ completed: task.completed }">{{ task.title }}</span>
        </label>
        <button class="btn-delete" @click="requestDelete(task.id)">🗑</button>
      </li>
    </TransitionGroup>

    <Popup 
      :open="isPopupOpen" 
      @close="isPopupOpen = false" 
      @confirm="confirmDelete"
    >
      <h2>Удалить?</h2> 
      <p>Вы уверены в том, что хотите удалить эту задачу?</p> 
    </Popup>
  </div>
</template>

<style scoped>
.todo-app {
  max-width: 500px;
  margin: 40px auto;
  font-family: sans-serif;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.input-group input {
  flex: 1;
  padding: 8px;
  border: 1px solid #bfbcbc;
  border-radius: 4px; 
}

.btn-add {
  background: #2e8aec;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.task-list { 
  list-style: none;
  padding: 0;
}

.task-item {
  display: flex;
  justify-content: space-between;
  padding: 12px; 
  border-bottom: 1px solid #bfbcbc;
  align-items: center;
}

.completed {
  text-decoration: line-through;
  color: gray;
}

.btn-delete {
  background: none;
  border: none;
  color: red;
  cursor: pointer;
  font-size: 16px;
}

.list-enter-active, .list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from, .list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

</style>
