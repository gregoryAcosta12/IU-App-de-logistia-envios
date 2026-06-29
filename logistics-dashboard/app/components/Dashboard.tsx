'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Truck, 
  Users, 
  MapPin, 
  Package,

  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  AlertCircle,

  Fuel,
  Wrench,
  Percent,
  X  
} from 'lucide-react'
import {  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { vehicles, drivers, routes, deliveries } from '../data/mockData'

const Dashboard: React.FC = () => {
  // Datos para gráficos
  const deliveryData = [
    { name: 'Lun', entregas: 12, retrasos: 2 },
    { name: 'Mar', entregas: 15, retrasos: 1 },
    { name: 'Mié', entregas: 8, retrasos: 3 },
    { name: 'Jue', entregas: 20, retrasos: 1 },
    { name: 'Vie', entregas: 18, retrasos: 2 },
    { name: 'Sáb', entregas: 10, retrasos: 0 },
    { name: 'Dom', entregas: 6, retrasos: 0 },
  ]

  const vehicleStatus = [
    { name: 'Activos', value: vehicles.filter(v => v.status === 'Activo').length, color: '#22c55e' },
    { name: 'Mantenimiento', value: vehicles.filter(v => v.status === 'En mantenimiento').length, color: '#f59e0b' },
    { name: 'Inactivos', value: vehicles.filter(v => v.status === 'Inactivo').length, color: '#ef4444' },
  ]

  const driverStatus = [
    { name: 'Disponibles', value: drivers.filter(d => d.status === 'Disponible').length, color: '#22c55e' },
    { name: 'En ruta', value: drivers.filter(d => d.status === 'En ruta').length, color: '#3b82f6' },
    { name: 'Descanso', value: drivers.filter(d => d.status === 'Descanso').length, color: '#f59e0b' },
  ]

  const stats = [
    { 
      title: 'Vehículos Activos', 
      value: vehicles.filter(v => v.status === 'Activo').length,
      total: vehicles.length,
      change: '+12.5%', 
      trend: 'up',
      icon: Truck,
      color: 'primary',
      description: 'vs mes anterior'
    },
    { 
      title: 'Conductores Disponibles', 
      value: drivers.filter(d => d.status === 'Disponible').length,
      total: drivers.length,
      change: '+8.2%', 
      trend: 'up',
      icon: Users,
      color: 'success',
      description: 'vs mes anterior'
    },
    { 
      title: 'Rutas Activas', 
      value: routes.filter(r => r.status === 'Activa').length,
      total: routes.length,
      change: '-2.1%', 
      trend: 'down',
      icon: MapPin,
      color: 'warning',
      description: 'vs mes anterior'
    },
    { 
      title: 'Entregas del Día', 
      value: deliveries.filter(d => d.status === 'Entregado').length,
      total: deliveries.length,
      change: '+15.3%', 
      trend: 'up',
      icon: Package,
      color: 'accent',
      description: 'vs día anterior'
    },
  ]

  const recentDeliveries = deliveries.slice(0, 4)
  const activeRoutes = routes.filter(r => r.status === 'Activa')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Pendiente': 'bg-yellow-500/20 text-yellow-700 border-yellow-200',
      'En ruta': 'bg-blue-500/20 text-blue-700 border-blue-200',
      'Entregado': 'bg-green-500/20 text-green-700 border-green-200',
      'Retrasado': 'bg-red-500/20 text-red-700 border-red-200',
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

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-slate-500/20 text-slate-600 border-slate-200',
            success: 'bg-green-500/20 text-green-600 border-green-200',
            warning: 'bg-yellow-500/20 text-yellow-600 border-yellow-200',
            accent: 'bg-blue-500/20 text-blue-600 border-blue-200',
          }
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                    <span className="text-sm text-slate-400">/ {stat.total}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-slate-400">{stat.description}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Delivery Chart */}
        <motion.div 
          className="lg:col-span-2 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Entregas Semanales</h3>
              <p className="text-sm text-slate-500">Últimos 7 días</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 text-sm bg-slate-200/50 text-slate-700 rounded-lg border border-slate-200">
                7D
              </button>
              <button className="px-3 py-1 text-sm text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                30D
              </button>
              <button className="px-3 py-1 text-sm text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                90D
              </button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deliveryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    color: '#0f172a'
                  }}
                />
                <Bar dataKey="entregas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="retrasos" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Vehicle Status */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Estado de Vehículos</h3>
              <p className="text-sm text-slate-500">Distribución actual</p>
            </div>
            <Truck className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={vehicleStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {vehicleStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    color: '#0f172a'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {vehicleStatus.map((item) => (
              <div key={item.name} className="text-center">
                <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: item.color }} />
                <p className="text-xs text-slate-500">{item.name}</p>
                <p className="text-sm font-bold text-slate-700">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Driver Status */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Estado de Conductores</h3>
              <p className="text-sm text-slate-500">Disponibilidad actual</p>
            </div>
            <Users className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-3">
            {driverStatus.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600">{item.name}</span>
                  <span className="text-sm font-medium text-slate-800">{item.value}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ 
                      width: `${(item.value / drivers.length) * 100}%`,
                      backgroundColor: item.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Active Routes */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Rutas Activas</h3>
              <p className="text-sm text-slate-500">En progreso ahora</p>
            </div>
            <MapPin className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {activeRoutes.map((route) => (
              <div key={route.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-800">{route.name}</span>
                  <span className="text-xs text-slate-500">{route.progress}%</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                      style={{ width: `${route.progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-slate-400">{route.origin} → {route.destination}</span>
                  <span className="text-xs text-slate-400">{route.distance}km</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Deliveries */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Entregas Recientes</h3>
              <p className="text-sm text-slate-500">Últimas actualizaciones</p>
            </div>
            <Package className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {recentDeliveries.map((delivery) => {
              const StatusIcon = getStatusIcon(delivery.status)
              return (
                <div key={delivery.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg ${getStatusColor(delivery.status)} flex-shrink-0`}>
                      <StatusIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate">{delivery.clientName}</p>
                      <p className="text-xs text-slate-500 truncate">{delivery.clientAddress}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(delivery.status)}`}>
                    {delivery.status}
                  </span>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-slate-500/10">
            <Fuel className="w-6 h-6 text-slate-500" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Combustible Promedio</p>
            <p className="text-xl font-bold text-slate-800">8.5 L/100km</p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10">
            <Percent className="w-6 h-6 text-green-500" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Eficiencia</p>
            <p className="text-xl font-bold text-green-600">94.2%</p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-yellow-500/10">
            <Clock className="w-6 h-6 text-yellow-500" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Tiempo Promedio</p>
            <p className="text-xl font-bold text-slate-800">4.2h</p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <Wrench className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Mantenimientos</p>
            <p className="text-xl font-bold text-slate-800">3</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard