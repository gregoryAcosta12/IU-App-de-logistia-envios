'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Search, 
  Filter, 
  Plus, 
  Eye,
  MoreVertical,
  Clock,
  CheckCircle,

  Calendar,
  Truck,
  User,

  Download,
  X,
  ArrowRight,
  Route as RouteIcon,

} from 'lucide-react'
import { routes, drivers, vehicles } from '../data/mockData'
import { Route } from '../types'

const Routes: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  const filteredRoutes = routes.filter(route => {
    const matchesSearch = route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          route.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          route.destination.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || route.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    const colors = {
      'Activa': 'bg-success-500/20 text-success-700 border-success-200',
      'Pendiente': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Completada': 'bg-info-500/20 text-info-700 border-info-200',
      'Cancelada': 'bg-slate-500/20 text-slate-700 border-slate-200'
    }
    return colors[status as keyof typeof colors] || colors['Pendiente']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Activa': Truck,
      'Pendiente': Clock,
      'Completada': CheckCircle,
      'Cancelada': X
    }
    return icons[status as keyof typeof icons] || Clock
  }

  const stats = [
    { label: 'Total Rutas', value: routes.length, icon: RouteIcon, color: 'primary' },
    { label: 'Activas', value: routes.filter(r => r.status === 'Activa').length, icon: Truck, color: 'success' },
    { label: 'Pendientes', value: routes.filter(r => r.status === 'Pendiente').length, icon: Clock, color: 'warning' },
    { label: 'Completadas', value: routes.filter(r => r.status === 'Completada').length, icon: CheckCircle, color: 'info' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Rutas</h2>
          <p className="text-sm text-slate-500">Gestión de rutas de transporte</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-slate-700 to-slate-800 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-slate-900/10"
        >
          <Plus className="w-4 h-4" />
          Nueva Ruta
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-slate-500/10 text-slate-600 border-slate-200',
            success: 'bg-success-500/10 text-success-600 border-success-200',
            warning: 'bg-warning-500/10 text-warning-600 border-warning-200',
            info: 'bg-info-500/10 text-info-600 border-info-200',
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
              placeholder="Buscar ruta..."
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/80 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            <option value="all">Todos los estados</option>
            <option value="Activa">Activa</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Completada">Completada</option>
            <option value="Cancelada">Cancelada</option>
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

      {/* Routes List */}
      <div className="space-y-4">
        {filteredRoutes.map((route, index) => {
          const StatusIcon = getStatusIcon(route.status)
          const driver = drivers.find(d => d.id === route.driverId)
          const vehicle = vehicles.find(v => v.id === route.vehicleId)
          return (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.01 }}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 rounded-xl bg-slate-500/10">
                    <RouteIcon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-800">{route.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(route.status)} flex items-center gap-1`}>
                        <StatusIcon className="w-3 h-3" />
                        {route.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <span className="text-sm text-slate-600">
                        {route.origin} <ArrowRight className="w-3 h-3 inline" /> {route.destination}
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-sm text-slate-500">{route.distance} km</span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-sm text-slate-500">{route.estimatedTime} horas</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      {driver && (
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <User className="w-3 h-3" />
                          <span>{driver.name}</span>
                        </div>
                      )}
                      {vehicle && (
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <Truck className="w-3 h-3" />
                          <span>{vehicle.plate}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="w-3 h-3" />
                        <span>{route.startDate}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                  <div className="flex-1 md:flex-none">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">Progreso</span>
                      <span className="text-xs font-medium text-slate-700">{route.progress}%</span>
                    </div>
                    <div className="w-full md:w-32 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-accent-500 rounded-full transition-all duration-1000"
                        style={{ width: `${route.progress}%` }}
                      />
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedRoute(route)
                      setShowDetails(true)
                    }}
                    className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <Eye className="w-4 h-4 text-slate-400" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Stops */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <MapPin className="w-3 h-3" />
                  <span>Paradas:</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {route.stops.map((stop, idx) => (
                    <React.Fragment key={stop.id}>
                      <span className="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded">
                        {stop.location} ({stop.type})
                      </span>
                      {idx < route.stops.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-slate-300" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Route Details Modal */}
      {showDetails && selectedRoute && (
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
                  <RouteIcon className="w-8 h-8 text-slate-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedRoute.name}</h3>
                  <p className="text-sm text-slate-500">ID: {selectedRoute.id}</p>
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
                <p className="text-xs text-slate-500">Origen</p>
                <p className="font-medium text-slate-800">{selectedRoute.origin}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Destino</p>
                <p className="font-medium text-slate-800">{selectedRoute.destination}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Distancia</p>
                <p className="font-medium text-slate-800">{selectedRoute.distance} km</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Tiempo Estimado</p>
                <p className="font-medium text-slate-800">{selectedRoute.estimatedTime} horas</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Estado</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedRoute.status)}`}>
                  {selectedRoute.status}
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Progreso</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent-500 rounded-full"
                      style={{ width: `${selectedRoute.progress}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{selectedRoute.progress}%</span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-slate-800 mb-2">Paradas</h4>
              <div className="space-y-2">
                {selectedRoute.stops.map((stop, idx) => (
                  <div key={stop.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-800">{stop.location}</p>
                      <p className="text-xs text-slate-500">{stop.type} • {stop.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-slate-800 mb-2">Asignaciones</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Conductor</p>
                  <p className="font-medium text-slate-800">
                    {drivers.find(d => d.id === selectedRoute.driverId)?.name || 'Sin asignar'}
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Vehículo</p>
                  <p className="font-medium text-slate-800">
                    {vehicles.find(v => v.id === selectedRoute.vehicleId)?.plate || 'Sin asignar'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors">
                Editar Ruta
              </button>
              <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                Ver en Mapa
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Routes