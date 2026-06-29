'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3,

  Package,
  Truck,

  Download,

  Activity,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  LineChart,
  CheckCircle
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,  PieChart as RePieChart, Pie, Cell, AreaChart, Area } from 'recharts'
import { deliveries, vehicles } from '../data/mockData'

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('7d')

  // Datos para gráficos
  const weeklyData = [
    { name: 'Lun', entregas: 12, km: 450, eficiencia: 85 },
    { name: 'Mar', entregas: 15, km: 520, eficiencia: 88 },
    { name: 'Mié', entregas: 8, km: 380, eficiencia: 82 },
    { name: 'Jue', entregas: 20, km: 680, eficiencia: 90 },
    { name: 'Vie', entregas: 18, km: 590, eficiencia: 87 },
    { name: 'Sáb', entregas: 10, km: 420, eficiencia: 84 },
    { name: 'Dom', entregas: 6, km: 250, eficiencia: 79 },
  ]



  const performanceData = [
    { name: 'Enero', rendimiento: 92 },
    { name: 'Febrero', rendimiento: 88 },
    { name: 'Marzo', rendimiento: 95 },
    { name: 'Abril', rendimiento: 97 },
    { name: 'Mayo', rendimiento: 93 },
    { name: 'Junio', rendimiento: 90 },
  ]

  const statusDistribution = [
    { name: 'Entregado', value: deliveries.filter(d => d.status === 'Entregado').length, color: '#22c55e' },
    { name: 'En ruta', value: deliveries.filter(d => d.status === 'En ruta').length, color: '#3b82f6' },
    { name: 'Pendiente', value: deliveries.filter(d => d.status === 'Pendiente').length, color: '#f59e0b' },
    { name: 'Retrasado', value: deliveries.filter(d => d.status === 'Retrasado').length, color: '#ef4444' },
  ]

  const priorityDistribution = [
    { name: 'Alta', value: deliveries.filter(d => d.priority === 'Alta').length, color: '#ef4444' },
    { name: 'Media', value: deliveries.filter(d => d.priority === 'Media').length, color: '#f59e0b' },
    { name: 'Baja', value: deliveries.filter(d => d.priority === 'Baja').length, color: '#22c55e' },
  ]

  const totalDeliveries = deliveries.length
  const completedDeliveries = deliveries.filter(d => d.status === 'Entregado').length
  const completionRate = Math.round((completedDeliveries / totalDeliveries) * 100)
  const avgEfficiency = Math.round(weeklyData.reduce((acc, d) => acc + d.eficiencia, 0) / weeklyData.length)

  const stats = [
    { 
      title: 'Total Entregas', 
      value: totalDeliveries,
      change: '+12.5%', 
      trend: 'up',
      icon: Package,
      color: 'primary'
    },
    { 
      title: 'Tasa de Éxito', 
      value: `${completionRate}%`,
      change: '+5.2%', 
      trend: 'up',
      icon: CheckCircle,
      color: 'success'
    },
    { 
      title: 'Eficiencia Promedio', 
      value: `${avgEfficiency}%`,
      change: '+3.8%', 
      trend: 'up',
      icon: Activity,
      color: 'info'
    },
    { 
      title: 'Vehículos Activos', 
      value: vehicles.filter(v => v.status === 'Activo').length,
      change: '+2', 
      trend: 'up',
      icon: Truck,
      color: 'accent'
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Analíticas</h2>
          <p className="text-sm text-slate-500">Métricas y rendimiento de la flota</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-white/80 border border-slate-200 rounded-lg p-1">
            {['7D', '30D', '90D'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range.toLowerCase())}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  timeRange === range.toLowerCase()
                    ? 'bg-slate-200/50 text-slate-800'
                    : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <button className="p-2 bg-white/80 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-slate-500/20 text-slate-600 border-slate-200',
            success: 'bg-success-500/20 text-success-600 border-success-200',
            info: 'bg-info-500/20 text-info-600 border-info-200',
            accent: 'bg-accent-500/20 text-accent-600 border-accent-200',
          }
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-success-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-danger-500" />
                    )}
                    <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-success-600' : 'text-danger-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-slate-400">vs mes anterior</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Performance */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Rendimiento Semanal</h3>
              <p className="text-sm text-slate-500">Entregas y eficiencia</p>
            </div>
            <BarChart3 className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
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
                <Bar dataKey="eficiencia" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Performance Trend */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Tendencia de Rendimiento</h3>
              <p className="text-sm text-slate-500">Evolución mensual</p>
            </div>
            <LineChart className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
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
                <Area 
                  type="monotone" 
                  dataKey="rendimiento" 
                  stroke="#6366f1" 
                  fillOpacity={1} 
                  fill="url(#colorPerformance)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Distribución por Estado</h3>
              <p className="text-sm text-slate-500">Estado actual de entregas</p>
            </div>
            <PieChart className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusDistribution.map((entry, index) => (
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
              </RePieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {statusDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-600">{item.name}</span>
                <span className="text-xs font-medium text-slate-800">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Priority Distribution */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Distribución por Prioridad</h3>
              <p className="text-sm text-slate-500">Nivel de prioridad de entregas</p>
            </div>
            <Activity className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={priorityDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {priorityDistribution.map((entry, index) => (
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
              </RePieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {priorityDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-600">{item.name}</span>
                <span className="text-xs font-medium text-slate-800">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Additional Metrics */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4">
          <p className="text-sm text-slate-500">Distancia Total</p>
          <p className="text-xl font-bold text-slate-800">2,450 km</p>
          <span className="text-xs text-success-600">+8.3% vs mes anterior</span>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4">
          <p className="text-sm text-slate-500">Tiempo Promedio</p>
          <p className="text-xl font-bold text-slate-800">4.2h</p>
          <span className="text-xs text-success-600">-5.1% vs mes anterior</span>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4">
          <p className="text-sm text-slate-500">Combustible</p>
          <p className="text-xl font-bold text-slate-800">8.5 L/100km</p>
          <span className="text-xs text-success-600">-2.3% vs mes anterior</span>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4">
          <p className="text-sm text-slate-500">Satisfacción</p>
          <p className="text-xl font-bold text-slate-800">4.8 ⭐</p>
          <span className="text-xs text-success-600">+0.2 vs mes anterior</span>
        </div>
      </motion.div>
    </div>
  )
}

export default Analytics