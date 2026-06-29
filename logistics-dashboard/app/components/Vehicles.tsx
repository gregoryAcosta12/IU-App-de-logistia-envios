'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Truck, 
  Search, 
  Filter, 
  Plus, 

  Eye,
  MoreVertical,
  Wrench,
  Fuel,
  MapPin,
  Calendar,
  Activity,
  CheckCircle,

  Download,
  X

} from 'lucide-react'
import { drivers, vehicles } from '../data/mockData'
import { Vehicle } from '../types'


const Vehicles: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vehicle.model.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || vehicle.status === filterStatus
    const matchesType = filterType === 'all' || vehicle.type === filterType
    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    const colors = {
      'Activo': 'bg-success-500/20 text-success-700 border-success-200',
      'En mantenimiento': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Inactivo': 'bg-slate-500/20 text-slate-700 border-slate-200'
    }
    return colors[status as keyof typeof colors] || colors['Inactivo']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Activo': CheckCircle,
      'En mantenimiento': Wrench,
      'Inactivo': X
    }
    return icons[status as keyof typeof icons] || X
  }

  const getTypeIcon = (type: string) => {
    const icons = {
      'Camión': Truck,
      'Furgoneta': Truck,
      'Vehículo': Truck,
      'Motocicleta': Truck
    }
    return icons[type as keyof typeof icons] || Truck
  }

  const stats = [
    { label: 'Total Vehículos', value: vehicles.length, icon: Truck, color: 'primary' },
    { label: 'Activos', value: vehicles.filter(v => v.status === 'Activo').length, icon: CheckCircle, color: 'success' },
    { label: 'En Mantenimiento', value: vehicles.filter(v => v.status === 'En mantenimiento').length, icon: Wrench, color: 'warning' },
    { label: 'Inactivos', value: vehicles.filter(v => v.status === 'Inactivo').length, icon: X, color: 'danger' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Vehículos</h2>
          <p className="text-sm text-slate-500">Gestión de la flota de vehículos</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-slate-700 to-slate-800 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-slate-900/10"
        >
          <Plus className="w-4 h-4" />
          Agregar Vehículo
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
            danger: 'bg-danger-500/10 text-danger-600 border-danger-200',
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
              placeholder="Buscar vehículo..."
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/80 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            <option value="all">Todos los estados</option>
            <option value="Activo">Activo</option>
            <option value="En mantenimiento">En mantenimiento</option>
            <option value="Inactivo">Inactivo</option>
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-white/80 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            <option value="all">Todos los tipos</option>
            <option value="Camión">Camión</option>
            <option value="Furgoneta">Furgoneta</option>
            <option value="Vehículo">Vehículo</option>
            <option value="Motocicleta">Motocicleta</option>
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

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVehicles.map((vehicle, index) => {
          const StatusIcon = getStatusIcon(vehicle.status)
          const TypeIcon = getTypeIcon(vehicle.type)
          return (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-500/10">
                    <TypeIcon className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">{vehicle.brand} {vehicle.model}</h3>
                    <p className="text-sm text-slate-500">{vehicle.plate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => {
                      setSelectedVehicle(vehicle)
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
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{vehicle.year}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Fuel className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{vehicle.fuelType}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Activity className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{vehicle.odometer.toLocaleString()} km</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">Capacidad: {vehicle.capacity} t</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {vehicle.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>Mant: {vehicle.nextMaintenance}</span>
                  </div>
                </div>
              </div>

              {vehicle.driverId && (
                <div className="mt-2 p-2 bg-slate-50 border border-slate-100 rounded-lg">
                  <p className="text-xs text-slate-500">Conductor asignado</p>
                  <p className="text-sm font-medium text-slate-700">
                    {drivers.find(d => d.id === vehicle.driverId)?.name || 'Sin asignar'}
                  </p>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Vehicle Details Modal */}
      {showDetails && selectedVehicle && (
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
                  <Truck className="w-8 h-8 text-slate-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedVehicle.brand} {selectedVehicle.model}</h3>
                  <p className="text-sm text-slate-500">ID: {selectedVehicle.id} • {selectedVehicle.plate}</p>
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
                <p className="text-xs text-slate-500">Tipo</p>
                <p className="font-medium text-slate-800">{selectedVehicle.type}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Año</p>
                <p className="font-medium text-slate-800">{selectedVehicle.year}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Combustible</p>
                <p className="font-medium text-slate-800">{selectedVehicle.fuelType}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Capacidad</p>
                <p className="font-medium text-slate-800">{selectedVehicle.capacity} toneladas</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Odómetro</p>
                <p className="font-medium text-slate-800">{selectedVehicle.odometer.toLocaleString()} km</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Estado</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedVehicle.status)}`}>
                  {selectedVehicle.status}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-slate-800 mb-2">Mantenimiento</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Último Mantenimiento</p>
                  <p className="font-medium text-slate-800">{selectedVehicle.lastMaintenance}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Próximo Mantenimiento</p>
                  <p className="font-medium text-slate-800">{selectedVehicle.nextMaintenance}</p>
                </div>
              </div>
            </div>

            {selectedVehicle.driverId && (
              <div className="mb-4">
                <h4 className="font-semibold text-slate-800 mb-2">Conductor Asignado</h4>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="font-medium text-slate-800">
                    {drivers.find(d => d.id === selectedVehicle.driverId)?.name || 'Sin asignar'}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors">
                Editar Vehículo
              </button>
              <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                Asignar Conductor
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Vehicles