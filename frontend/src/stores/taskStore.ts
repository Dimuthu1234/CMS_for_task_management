import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, CreateTaskData, UpdateTaskData, TaskStatus } from '@/types'
import { taskApi } from '@/api/taskApi'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([])
  const loading = ref<boolean>(false)

  const tasksByStatus = computed(() => {
    return {
      TODO: tasks.value.filter(t => t.status === 'TODO').sort((a, b) => a.order - b.order),
      IN_PROGRESS: tasks.value.filter(t => t.status === 'IN_PROGRESS').sort((a, b) => a.order - b.order),
      CODE_REVIEW: tasks.value.filter(t => t.status === 'CODE_REVIEW').sort((a, b) => a.order - b.order),
      COMPLETED: tasks.value.filter(t => t.status === 'COMPLETED').sort((a, b) => a.order - b.order),
    }
  })

  const fetchTasks = async () => {
    loading.value = true
    try {
      const response = await taskApi.getAll()
      tasks.value = response.data
    } finally {
      loading.value = false
    }
  }

  const createTask = async (taskData: CreateTaskData) => {
    const response = await taskApi.create(taskData)
    tasks.value.push(response.task)
    return response.task
  }

  const updateTask = async (id: number, taskData: UpdateTaskData) => {
    const response = await taskApi.update(id, taskData)
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value[index] = response.task
    }
    return response.task
  }

  const deleteTask = async (id: number) => {
    await taskApi.delete(id)
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  const updateTaskStatus = async (id: number, status: TaskStatus, order?: number) => {
    const response = await taskApi.updateStatus(id, { status, order })
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value[index] = response.task
    }
    return response.task
  }

  const moveTask = async (taskId: number, newStatus: TaskStatus, newOrder: number) => {
    const task = tasks.value.find(t => t.id === taskId)
    if (!task) return

    const oldStatus = task.status
    const oldOrder = task.order

    task.status = newStatus
    task.order = newOrder

    try {
      await updateTaskStatus(taskId, newStatus, newOrder)
    } catch (error) {
      task.status = oldStatus
      task.order = oldOrder
      throw error
    }
  }

  return {
    tasks,
    loading,
    tasksByStatus,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    moveTask,
  }
})
