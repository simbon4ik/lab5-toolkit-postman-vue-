import { ref } from 'vue';

export interface Task {
  id: number | string;
  title: string;
  completed: boolean;
}

export function useTasks() {
  const tasks = ref<Task[]>([]);
  const error = ref<string | null>(null);

  const fetchTasks = async () => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      tasks.value = JSON.parse(saved);
      return;
    }
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
      const json = await res.json();
      tasks.value = json;
      saveToStorage();
    } catch (e) {
      error.value = 'Failed to load tasks';
    }
  };

  const saveToStorage = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks.value));
  };

  const addTask = async (title: string) => {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos', {
        method: 'POST',
        body: JSON.stringify({ title, completed: false, userId: 1 }),
        headers: { 'Content-type': 'application/json; charset=UTF-8' },
      });
      if (res.ok) {
        const newTask = await res.json();
        newTask.id = Date.now(); 
        tasks.value.unshift(newTask);
        saveToStorage();
      }
    } catch (e) {
      error.value = 'Failed to add task';
    }
  };

  const toggleTask = async (task: Task) => {
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${task.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ completed: !task.completed }),
        headers: { 'Content-type': 'application/json; charset=UTF-8' },
      });
      if (res.ok) {
        task.completed = !task.completed;
        saveToStorage();
      }
    } catch (e) {
       error.value = 'Failed to change task status';
    }
  };

  const deleteTask = async (id: number | string) => {
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        tasks.value = tasks.value.filter(t => t.id !== id);
        saveToStorage();
      }
    } catch (e) {
       error.value = 'Failed to delete task';
    }
  };
  return { tasks, error, fetchTasks, addTask, toggleTask, deleteTask };
}