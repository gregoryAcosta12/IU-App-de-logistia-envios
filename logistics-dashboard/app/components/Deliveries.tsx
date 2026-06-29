'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Package,
  Search,
  Filter,
  Plus,
  Eye,
  MoreVertical,
  Clock,
  CheckCircle,
  AlertCircle,
  Truck,
  
  MapPin,

  Download,
  X
 
} from 'lucide-react'
import { deliveries, routes } from '../data/mockData'
import { Delivery } from '../types'

const Deliveries: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  const filteredDeliveries = deliveries.filter(delivery => {
    const matchesSearch = delivery.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          delivery.clientAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          delivery.packageId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || delivery.status === filterStatus
    const matchesPriority = filterPriority === 'all' || delivery.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getStatusColor = (status: string) => {
    const colors = {
      'Pendiente': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'En ruta': 'bg-info-500/20 text-info-700 border-info-200',
      'Entregado': 'bg-success-500/20 text-success-700 border-success-200',
      'Retrasado': 'bg-danger-500/20 text-danger-700 border-danger-200',
      'Cancelado': 'bg-slate-500/20 text-slate-700 border-slate-200'
    }
    return colors[status as keyof typeof colors] || colors['Pendiente']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Pendiente': Clock,
      'En ruta': Truck,
      'Entregado': CheckCircle,
      'Retrasado': AlertCircle,
      'Cancelado': X
    }
    return icons[status as keyof typeof icons] || Clock
  }

  const getPriorityColor = (priority: string) => {
    const colors = {
      'Alta': 'bg-danger-500/20 text-danger-700 border-danger-200',
      'Media': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Baja': 'bg-success-500/20 text-success-700 border-success-200'
    }
    return colors[priority as keyof typeof colors] || colors['Media']
  }

  const getPriorityIcon = (priority: string) => {
    const icons = {
      'Alta': AlertCircle,
      'Media': Clock,
      'Baja': CheckCircle
    }
    return icons[priority as keyof typeof icons] || Clock
  }

  const stats = [
    { label: 'Total Entregas', value: deliveries.length, icon: Package, color: 'primary' },
    { label: 'Entregadas', value: deliveries.filter(d => d.status === 'Entregado').length, icon: CheckCircle, color: 'success' },
    { label: 'En Ruta', value: deliveries.filter(d => d.status === 'En ruta').length, icon: Truck, color: 'info' },
    { label: 'Pendientes', value: deliveries.filter(d => d.status === 'Pendiente').length, icon: Clock, color: 'warning' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Entregas</h2>
          <p className="text-sm text-slate-500">Gestión de entregas y envíos</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-slate-700 to-slate-800 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-slate-900/10"
        >
          <Plus className="w-4 h-4" />
          Nueva Entrega
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-slate-500/10 text-slate-600 border-slate-200',
            success: 'bg-success-500/10 text-success-600 border-success-200',
            info: 'bg-info-500/10 text-info-600 border-info-200',
            warning: 'bg-warning-500/10 text-warning-600 border-warning-200',
          }
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-64 bg-white/80 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="Buscar entrega..."
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/80 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            <option value="all">Todos los estados</option>
            <option value="Pendiente">Pendiente</option>
            <option value="En ruta">En ruta</option>
            <option value="Entregado">Entregado</option>
            <option value="Retrasado">Retrasado</option>
            <option value="Cancelado">Cancelado</option>
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-white/80 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            <option value="all">Todas las prioridades</option>
            <option value="Alta">Alta</option>
            <option value="Media">Media</option>
            <option value="Baja">Baja</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 bg-white/80 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4 text-slate-600" />
          </button>
          <button className="p-2 bg-white/80 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Deliveries Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDeliveries.map((delivery, index) => {
          const StatusIcon = getStatusIcon(delivery.status)
          const PriorityIcon = getPriorityIcon(delivery.priority)
          const route = routes.find(r => r.id === delivery.routeId)
       
          return (
            <motion.div
              key={delivery.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-500/10">
                    <Package className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">{delivery.clientName}</h3>
                    <p className="text-sm text-slate-500">ID: {delivery.packageId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => {
                      setSelectedDelivery(delivery)
                      setShowDetails(true)
                    }}
                    className="p-1 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <Eye className="w-4 h-4 text-slate-400" />
                  </button>
                  <button className="p-1 rounded-lg hover:bg-slate-100 transition-colors">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600 truncate">{delivery.clientAddress}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">Estimado: {delivery.estimatedTime}</span>
                </div>
                {delivery.deliveredAt && (
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">Entregado: {delivery.deliveredAt}</span>
                  </div>
                )}
                {route && (
                  <div className="flex items-center gap-2 text-sm">
                    <Truck className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">Ruta: {route.name}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(delivery.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {delivery.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(delivery.priority)} flex items-center gap-1`}>
                      <PriorityIcon className="w-3 h-3" />
                      {delivery.priority}
                    </span>
                  </div>
                  {delivery.signature && (
                    <span className="text-xs text-slate-400">✓ Firmado</span>
                  )}
                </div>
              </div>

              {delivery.notes && (
                <div className="mt-2 p-2 bg-slate-50 border border-slate-100 rounded-lg">
                  <p className="text-xs text-slate-500">{delivery.notes}</p>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Delivery Details Modal */}
      {showDetails && selectedDelivery && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-slate-500/10">
                  <Package className="w-8 h-8 text-slate-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedDelivery.clientName}</h3>
                  <p className="text-sm text-slate-500">ID: {selectedDelivery.id} • {selectedDelivery.packageId}</p>
                </div>
              </div>
              <button 
                onClick={() => setShowDetails(false)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Estado</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedDelivery.status)}`}>
                  {selectedDelivery.status}
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Prioridad</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(selectedDelivery.priority)}`}>
                  {selectedDelivery.priority}
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Hora Estimada</p>
                <p className="font-medium text-slate-800">{selectedDelivery.estimatedTime}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Entregado</p>
                <p className="font-medium text-slate-800">{selectedDelivery.deliveredAt || 'Pendiente'}</p>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-slate-800 mb-2">Dirección</h4>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-slate-800">{selectedDelivery.clientAddress}</p>
              </div>
            </div>

            {selectedDelivery.notes && (
              <div className="mb-4">
                <h4 className="font-semibold text-slate-800 mb-2">Notas</h4>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-slate-600">{selectedDelivery.notes}</p>
                </div>
              </div>
            )}

            {selectedDelivery.signature && (
              <div className="mb-4">
                <h4 className="font-semibold text-slate-800 mb-2">Firma</h4>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-slate-600">✓ {selectedDelivery.signature}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors">
                Editar Entrega
              </button>
              <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                Ver Ruta
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Deliveries