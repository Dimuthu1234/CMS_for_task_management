import type {
  Task,
  TaskResponse,
  CreateTaskData,
  UpdateTaskData,
  UpdateTaskStatusData,
} from '@/types'
import apiClient from './axios'

export const taskApi = {
  getAll: async (): Promise<{ data: Task[] }> => {
    const response = await apiClient.get<{ data: Task[] }>('/tasks')
    return response.data
  },

  getById: async (id: number): Promise<{ data: Task }> => {
    const response = await apiClient.get<{ data: Task }>(`/tasks/${id}`)
    return response.data
  },

  create: async (taskData: CreateTaskData): Promise<TaskResponse> => {
    const { data } = await apiClient.post<TaskResponse>('/tasks', taskData)
    return data
  },

  update: async (id: number, taskData: UpdateTaskData): Promise<TaskResponse> => {
    const { data } = await apiClient.put<TaskResponse>(`/tasks/${id}`, taskData)
    return data
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`)
  },

  updateStatus: async (id: number, statusData: UpdateTaskStatusData): Promise<TaskResponse> => {
    const { data } = await apiClient.patch<TaskResponse>(`/tasks/${id}/status`, statusData)
    return data
  },

  getByStatus: async (status: string): Promise<{ data: Task[] }> => {
    const response = await apiClient.get<{ data: Task[] }>(`/tasks/status/${status}`)
    return response.data
  },

  getMyTasks: async (): Promise<{ data: Task[] }> => {
    const response = await apiClient.get<{ data: Task[] }>('/tasks/my-tasks')
    return response.data
  },
}
