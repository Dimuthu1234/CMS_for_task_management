<template>
  <div
    class="bg-white rounded-lg shadow-md p-4 cursor-move hover:shadow-lg transition-shadow border-l-4"
    :class="priorityBorderClass"
    :data-task-id="task.id"
  >
    <div class="flex justify-between items-start mb-2">
      <h3 class="text-sm font-semibold text-gray-900 flex-1">{{ task.title }}</h3>
      <div class="flex gap-1 ml-2">
        <button
          @click="$emit('edit', task)"
          class="text-blue-500 hover:text-blue-700 p-1"
          title="Edit"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>
        <button
          @click="$emit('delete', task.id)"
          class="text-red-500 hover:text-red-700 p-1"
          title="Delete"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
    </div>

    <p v-if="task.description" class="text-xs text-gray-600 mb-3 line-clamp-2">
      {{ task.description }}
    </p>

    <div class="flex items-center justify-between text-xs">
      <span :class="priorityClass" class="px-2 py-1 rounded font-medium">
        {{ task.priority }}
      </span>

      <div class="flex items-center gap-2">
        <span v-if="task.due_date" class="text-gray-500 flex items-center">
          <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
          </svg>
          {{ formatDate(task.due_date) }}
        </span>

        <div v-if="task.assigned_user" class="flex items-center" :title="task.assigned_user.name">
          <div class="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-medium">
            {{ getInitials(task.assigned_user.name) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Task } from '@/types'

const props = defineProps<{
  task: Task
}>()

defineEmits<{
  edit: [task: Task]
  delete: [id: number]
}>()

const priorityClass = computed(() => {
  const classes = {
    HIGH: 'bg-red-100 text-red-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    LOW: 'bg-green-100 text-green-800',
  }
  return classes[props.task.priority]
})

const priorityBorderClass = computed(() => {
  const classes = {
    HIGH: 'border-red-500',
    MEDIUM: 'border-yellow-500',
    LOW: 'border-green-500',
  }
  return classes[props.task.priority]
})

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
