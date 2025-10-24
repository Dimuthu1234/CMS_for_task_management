export interface User {
  id: number
  name: string
  email: string
  created_at?: string
  updated_at?: string
}

export interface Task {
  id: number
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  order: number
  due_date: string | null
  assigned_to: number | null
  assigned_user?: User
  created_by: number
  creator?: User
  created_at: string
  updated_at: string
}

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'CODE_REVIEW' | 'COMPLETED'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface AuthResponse {
  message: string
  user: User
  token: string
}

export interface TaskResponse {
  message: string
  task: Task
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface CreateTaskData {
  title: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  assigned_to?: number
  due_date?: string
}

export interface UpdateTaskData {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  assigned_to?: number
  due_date?: string
}

export interface UpdateTaskStatusData {
  status: TaskStatus
  order?: number
}

export interface Alert {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
}
