<template>
  <div class="bg-gray-100 rounded-lg p-4 min-h-[600px] flex flex-col">
    <div class="flex items-center justify-between mb-4">
      <h2 class="font-bold text-gray-700 flex items-center">
        <span :class="statusColorClass" class="w-3 h-3 rounded-full mr-2"></span>
        {{ title }}
        <span class="ml-2 bg-gray-200 text-gray-600 text-xs font-semibold px-2 py-1 rounded-full">
          {{ tasks.length }}
        </span>
      </h2>
      <button
        @click="$emit('add-task', status)"
        class="text-gray-500 hover:text-gray-700 p-1"
        title="Add task"
      >
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
        </svg>
      </button>
    </div>

    <div ref="columnRef" class="flex-1 overflow-y-auto">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @edit="$emit('edit-task', $event)"
        @delete="$emit('delete-task', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TaskCard from './TaskCard.vue'
import type { Task, TaskStatus } from '@/types'

const props = defineProps<{
  title: string
  status: TaskStatus
  tasks: Task[]
}>()

defineEmits<{
  'add-task': [status: TaskStatus]
  'edit-task': [task: Task]
  'delete-task': [id: number]
}>()

const statusColorClass = computed(() => {
  const colors = {
    TODO: 'bg-gray-500',
    IN_PROGRESS: 'bg-blue-500',
    CODE_REVIEW: 'bg-yellow-500',
    COMPLETED: 'bg-green-500',
  }
  return colors[props.status]
})
</script>
