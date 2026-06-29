import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, 
  X, 
  Clock, 
  AlertCircle,
  CheckCircle,
  Wrench,
  MapPin,
  User,
  Fuel,
  LucideIcon
} from 'lucide-react'

interface Notification {
  id: string
  type: 'success' | 'warning' | 'error' | 'info'
  title: string
  message: string
  time: string
  read: boolean
  icon: LucideIcon // Cambiado de null a LucideIcon
}

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'N001',
      type: 'success',
      title: 'Entrega completada',
      message: 'La entrega DEL001 ha sido completada exitosamente',
      time: 'Hace 5 minutos',
      read: false,
      icon: CheckCircle
    },
    {
      id: 'N002',
      type: 'warning',
      title: 'Mantenimiento programado',
      message: 'El vehículo V003 requiere mantenimiento en 3 días',
      time: 'Hace 15 minutos',
      read: false,
      icon: Wrench
    },
    {
      id: 'N003',
      type: 'error',
      title: 'Retraso en entrega',
      message: 'La entrega DEL003 presenta retraso de 30 minutos',
      time: 'Hace 30 minutos',
      read: false,
      icon: AlertCircle
    },
    {
      id: 'N004',
      type: 'info',
      title: 'Nueva ruta asignada',
      message: 'La ruta R004 ha sido asignada al conductor Juan Pérez',
      time: 'Hace 1 hora',
      read: true,
      icon: MapPin
    },
    {
      id: 'N005',
      type: 'success',
      title: 'Conductor disponible',
      message: 'El conductor Carlos Gómez está disponible para nuevas rutas',
      time: 'Hace 2 horas',
      read: true,
      icon: User
    },
    {
      id: 'N006',
      type: 'warning',
      title: 'Combustible bajo',
      message: 'El vehículo V002 tiene nivel de combustible crítico',
      time: 'Hace 3 horas',
      read: true,
      icon: Fuel
    }
  ])

  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const getTypeStyles = (type: string) => {
    const styles = {
      success: 'bg-green-500/20 text-green-700 border-green-200',
      warning: 'bg-yellow-500/20 text-yellow-700 border-yellow-200',
      error: 'bg-red-500/20 text-red-700 border-red-200',
      info: 'bg-blue-500/20 text-blue-700 border-blue-200'
    }
    return styles[type as keyof typeof styles] || styles.info
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg bg-white/80 border border-slate-200 hover:bg-slate-50 transition-colors"
      >
        <Bell className="w-5 h-5 text-slate-600" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-96 bg-white border border-slate-200 rounded-xl shadow-2xl shadow-black/10 z-50 max-h-[500px] overflow-hidden"
            >
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">Notificaciones</h3>
                  <p className="text-sm text-slate-500">{unreadCount} no leídas</p>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-sm text-slate-600 hover:text-slate-800 transition-colors"
                  >
                    Marcar todas como leídas
                  </button>
                )}
              </div>

              <div className="overflow-y-auto max-h-[400px]">
                {notifications.map((notification) => {
                  const IconComponent = notification.icon
                  return (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                        !notification.read ? 'bg-slate-50/50' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${getTypeStyles(notification.type)} flex-shrink-0`}>
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <p className="text-sm font-medium text-slate-800 truncate">
                              {notification.title}
                            </p>
                            <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                              {!notification.read && (
                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-pulse" />
                              )}
                              <button
                                onClick={() => deleteNotification(notification.id)}
                                className="text-slate-300 hover:text-slate-500 transition-colors"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 mt-1">{notification.message}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span className="text-xs text-slate-400">{notification.time}</span>
                          </div>
                        </div>
                      </div>
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="mt-2 text-xs text-slate-500 hover:text-slate-700 transition-colors"
                        >
                          Marcar como leída
                        </button>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {notifications.length === 0 && (
                <div className="py-8 text-center text-slate-400">
                  <Bell className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>No hay notificaciones</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Notifications