'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users,
  UserPlus,
  Search,
  Filter,
  Mail,
  Phone,
  Star,
  Award,
  Calendar,
  Clock,
  CheckCircle,
  
  MoreVertical,
  Download,

  Eye,
  X,
  Truck,

} from 'lucide-react'
import { drivers, vehicles } from '../data/mockData'
import { Driver } from '../types'

const Drivers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch = driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          driver.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          driver.license.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || driver.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    const colors = {
      'Disponible': 'bg-success-500/20 text-success-700 border-success-200',
      'En ruta': 'bg-info-500/20 text-info-700 border-info-200',
      'Descanso': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Vacaciones': 'bg-slate-500/20 text-slate-700 border-slate-200'
    }
    return colors[status as keyof typeof colors] || colors['Disponible']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Disponible': CheckCircle,
      'En ruta': Truck,
      'Descanso': Clock,
      'Vacaciones': Calendar
    }
    return icons[status as keyof typeof icons] || CheckCircle
  }

  const stats = [
    { label: 'Total Conductores', value: drivers.length, icon: Users, color: 'primary' },
    { label: 'Disponibles', value: drivers.filter(d => d.status === 'Disponible').length, icon: CheckCircle, color: 'success' },
    { label: 'En Ruta', value: drivers.filter(d => d.status === 'En ruta').length, icon: Truck, color: 'info' },
    { label: 'Descanso', value: drivers.filter(d => d.status === 'Descanso').length, icon: Clock, color: 'warning' },
  ]

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3 h-3 ${
              i < Math.floor(rating) 
                ? 'text-warning-500 fill-warning-500' 
                : i < rating 
                ? 'text-warning-500 fill-warning-500 opacity-50' 
                : 'text-slate-300'
            }`}
          />
        ))}
        <span className="text-xs text-slate-500 ml-1">{rating.toFixed(1)}</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Conductores</h2>
          <p className="text-sm text-slate-500">Gestión del equipo de conductores</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-slate-700 to-slate-800 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-slate-900/10"
        >
          <UserPlus className="w-4 h-4" />
          Agregar Conductor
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
              placeholder="Buscar conductor..."
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/80 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            <option value="all">Todos los estados</option>
            <option value="Disponible">Disponible</option>
            <option value="En ruta">En ruta</option>
            <option value="Descanso">Descanso</option>
            <option value="Vacaciones">Vacaciones</option>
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

      {/* Drivers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDrivers.map((driver, index) => {
          const StatusIcon = getStatusIcon(driver.status)
          const vehicle = vehicles.find(v => v.id === driver.vehicleId)
          return (
            <motion.div
              key={driver.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-slate-600 to-slate-800 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-slate-900/20">
                    {driver.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">{driver.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">{driver.license}</span>
                      <span className="text-xs text-slate-300">•</span>
                      <span className="text-xs text-slate-500">{driver.experience} años</span>
                    </div>
                    {renderStars(driver.rating)}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => {
                      setSelectedDriver(driver)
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
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{driver.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{driver.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{driver.trips} viajes</span>
                </div>
                {vehicle && (
                  <div className="flex items-center gap-2 text-sm">
                    <Truck className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">{vehicle.brand} {vehicle.model}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(driver.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {driver.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {driver.certifications.slice(0, 2).map((cert, idx) => (
                      <span key={idx} className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {cert.substring(0, 8)}...
                      </span>
                    ))}
                    {driver.certifications.length > 2 && (
                      <span className="text-xs text-slate-400">+{driver.certifications.length - 2}</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Driver Details Modal */}
      {showDetails && selectedDriver && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-slate-600 to-slate-800 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-slate-900/20">
                  {selectedDriver.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedDriver.name}</h3>
                  <p className="text-sm text-slate-500">ID: {selectedDriver.id}</p>
                  {renderStars(selectedDriver.rating)}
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
                <p className="text-xs text-slate-500">Licencia</p>
                <p className="font-medium text-slate-800">{selectedDriver.license}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Experiencia</p>
                <p className="font-medium text-slate-800">{selectedDriver.experience} años</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Viajes</p>
                <p className="font-medium text-slate-800">{selectedDriver.trips}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Estado</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedDriver.status)}`}>
                  {selectedDriver.status}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-slate-800 mb-2">Contacto</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="font-medium text-slate-800 text-sm">{selectedDriver.email}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Teléfono</p>
                  <p className="font-medium text-slate-800">{selectedDriver.phone}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg col-span-2">
                  <p className="text-xs text-slate-500">Dirección</p>
                  <p className="font-medium text-slate-800 text-sm">{selectedDriver.address}</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-slate-800 mb-2">Vehículo Asignado</h4>
              <div className="p-3 bg-slate-50 rounded-lg">
                {selectedDriver.vehicleId ? (
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-slate-400" />
                    <p className="font-medium text-slate-800">
                      {vehicles.find(v => v.id === selectedDriver.vehicleId)?.brand || 'Sin asignar'}{' '}
                      {vehicles.find(v => v.id === selectedDriver.vehicleId)?.model || ''}
                    </p>
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm">No tiene vehículo asignado</p>
                )}
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-slate-800 mb-2">Certificaciones</h4>
              <div className="flex flex-wrap gap-2">
                {selectedDriver.certifications.map((cert, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-lg">
                    {cert}
                  </span>
                ))}
                {selectedDriver.certifications.length === 0 && (
                  <p className="text-slate-500 text-sm">No tiene certificaciones</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors">
                Editar Conductor
              </button>
              <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                Contactar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Drivers