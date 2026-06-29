'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Truck,
  Users,
  MapPin,
  Package,
  Plus,
  Search,
  Calendar,
  Activity,
  Settings,
  FileText,
  Bell,
  BarChart3
} from 'lucide-react'

const QuickActions: React.FC = () => {
  const actions = [
    { icon: Package, label: 'Nueva Entrega', color: 'from-slate-600 to-slate-700', description: 'Registrar envío' },
    { icon: Truck, label: 'Agregar Vehículo', color: 'from-slate-500 to-slate-600', description: 'Añadir a flota' },
    { icon: Users, label: 'Nuevo Conductor', color: 'from-slate-600 to-slate-700', description: 'Registrar personal' },
    { icon: MapPin, label: 'Nueva Ruta', color: 'from-slate-500 to-slate-600', description: 'Planificar ruta' },
    { icon: Calendar, label: 'Mantenimiento', color: 'from-slate-600 to-slate-700', description: 'Programar mantenimiento' },
    { icon: Activity, label: 'Reporte', color: 'from-slate-500 to-slate-600', description: 'Generar reporte' },
    { icon: BarChart3, label: 'Analíticas', color: 'from-slate-600 to-slate-700', description: 'Ver métricas' },
    { icon: Settings, label: 'Configuración', color: 'from-slate-500 to-slate-600', description: 'Ajustes del sistema' },
  ]

  return (
    <motion.div 
      className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {actions.map((action, index) => {
        const Icon = action.icon
        return (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/80 border border-slate-200 hover:shadow-xl transition-all duration-300 group"
          >
            <div className={`p-3 rounded-xl bg-gradient-to-r ${action.color} shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-slate-700 group-hover:text-slate-800 transition-colors">
              {action.label}
            </span>
            <span className="text-xs text-slate-400">{action.description}</span>
          </motion.button>
        )
      })}
    </motion.div>
  )
}

export default QuickActions