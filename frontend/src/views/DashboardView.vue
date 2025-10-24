<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <div class="mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Task Management</h1>
            <p class="text-sm text-gray-600">Welcome, {{ authStore.user?.name }}</p>
          </div>
          <button
            @click="handleLogout"
            class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Logout
          </button>
        </div>
      </div>
    </header>

    <!-- Kanban Board -->
    <main class="mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="column in columns"
          :key="column.status"
          class="bg-gray-100 rounded-lg p-4 min-h-[600px] flex flex-col"
        >
          <!-- Column Header -->
          <div class="flex items-center justify-between mb-4">
            <h2 class="font-bold text-gray-700 flex items-center">
              <span :class="column.colorClass" class="w-3 h-3 rounded-full mr-2"></span>
              {{ column.title }}
              <span class="ml-2 bg-gray-200 text-gray-600 text-xs font-semibold px-2 py-1 rounded-full">
                {{ taskStore.tasksByStatus[column.status].length }}
              </span>
            </h2>
            <button
              @click="openCreateModal(column.status)"
              class="text-gray-500 hover:text-gray-700 p-1"
              title="Add task"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>

          <!-- Task List -->
          <div class="flex-1 overflow-y-auto space-y-3">
            <!-- Debug: Show if no tasks -->
            <div v-if="taskStore.tasksByStatus[column.status].length === 0" class="text-gray-400 text-sm text-center py-4">
              No tasks yet
            </div>

            <!-- Tasks (Simple render for debugging) -->
            <TaskCard
              v-for="task in taskStore.tasksByStatus[column.status]"
              :key="task.id"
              :task="task"
              @edit="openEditModal"
              @delete="handleDeleteTask"
            />
          </div>
        </div>
      </div>
    </main>

    <!-- Task Modal -->
    <TaskModal
      :is-open="isModalOpen"
      :task="selectedTask"
      :default-status="defaultStatus"
      @close="closeModal"
      @save="handleSaveTask"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { VueDraggable } from 'vue-draggable-plus'
import { useAuthStore } from '@/stores/authStore'
import { useTaskStore } from '@/stores/taskStore'
import { useAlertStore } from '@/stores/alertStore'
import TaskCard from '@/components/TaskCard.vue'
import TaskModal from '@/components/TaskModal.vue'
import type { Task, TaskStatus, CreateTaskData, UpdateTaskData } from '@/types'

const router = useRouter()
const authStore = useAuthStore()
const taskStore = useTaskStore()
const alertStore = useAlertStore()

const isModalOpen = ref(false)
const selectedTask = ref<Task | null>(null)
const defaultStatus = ref<TaskStatus>('TODO')

const columns = [
  { status: 'TODO' as TaskStatus, title: 'To Do', colorClass: 'bg-gray-500' },
  { status: 'IN_PROGRESS' as TaskStatus, title: 'In Progress', colorClass: 'bg-blue-500' },
  { status: 'CODE_REVIEW' as TaskStatus, title: 'Code Review', colorClass: 'bg-yellow-500' },
  { status: 'COMPLETED' as TaskStatus, title: 'Completed', colorClass: 'bg-green-500' },
]

onMounted(async () => {
  try {
    await taskStore.fetchTasks()
    console.log('Tasks loaded:', taskStore.tasks.length)
    console.log('Tasks by status:', taskStore.tasksByStatus)
  } catch (error) {
    console.error('Failed to load tasks:', error)
    alertStore.error('Failed to load tasks')
  }
})

const handleLogout = async () => {
  try {
    await authStore.logout()
    alertStore.success('Logged out successfully')
    router.push('/login')
  } catch (error) {
    alertStore.error('Logout failed')
  }
}

const openCreateModal = (status: TaskStatus) => {
  selectedTask.value = null
  defaultStatus.value = status
  isModalOpen.value = true
}

const openEditModal = (task: Task) => {
  selectedTask.value = task
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  selectedTask.value = null
}

const handleSaveTask = async (data: CreateTaskData | UpdateTaskData) => {
  try {
    if (selectedTask.value) {
      await taskStore.updateTask(selectedTask.value.id, data as UpdateTaskData)
      alertStore.success('Task updated successfully')
    } else {
      await taskStore.createTask(data as CreateTaskData)
      alertStore.success('Task created successfully')
    }
    closeModal()
  } catch (error: any) {
    alertStore.error(error.response?.data?.message || 'Failed to save task')
  }
}

const handleDeleteTask = async (id: number) => {
  if (confirm('Are you sure you want to delete this task?')) {
    try {
      await taskStore.deleteTask(id)
      alertStore.success('Task deleted successfully')
    } catch (error) {
      alertStore.error('Failed to delete task')
    }
  }
}

const handleDragChange = async (event: any, newStatus: TaskStatus) => {
  // Handle when task is added to a new column
  if (event.added) {
    const task = event.added.element
    const newIndex = event.added.newIndex

    try {
      await taskStore.moveTask(task.id, newStatus, newIndex)
      alertStore.success('Task moved successfully')
    } catch (error) {
      alertStore.error('Failed to move task')
      // Refresh tasks on error to restore correct state
      await taskStore.fetchTasks()
    }
  }
}
</script>
