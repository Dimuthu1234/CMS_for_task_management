import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Alert } from '@/types'

export const useAlertStore = defineStore('alert', () => {
  const alerts = ref<Alert[]>([])

  const addAlert = (type: Alert['type'], message: string, duration = 5000) => {
    const id = Math.random().toString(36).substring(7)
    const alert: Alert = { id, type, message }

    alerts.value.push(alert)

    if (duration > 0) {
      setTimeout(() => {
        removeAlert(id)
      }, duration)
    }

    return id
  }

  const removeAlert = (id: string) => {
    const index = alerts.value.findIndex(a => a.id === id)
    if (index !== -1) {
      alerts.value.splice(index, 1)
    }
  }

  const success = (message: string, duration?: number) => {
    return addAlert('success', message, duration)
  }

  const error = (message: string, duration?: number) => {
    return addAlert('error', message, duration)
  }

  const warning = (message: string, duration?: number) => {
    return addAlert('warning', message, duration)
  }

  const info = (message: string, duration?: number) => {
    return addAlert('info', message, duration)
  }

  return {
    alerts,
    addAlert,
    removeAlert,
    success,
    error,
    warning,
    info,
  }
})
