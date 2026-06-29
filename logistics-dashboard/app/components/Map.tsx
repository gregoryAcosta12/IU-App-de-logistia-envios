'use client'

import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  Truck,
  Navigation,
  Target,
  Activity,
  RefreshCw,
  ZoomIn,
  ZoomOut,
  Layers,
} from 'lucide-react'
import { vehicles, routes, drivers } from '../data/mockData'

const Map: React.FC = () => {
  const [zoom, setZoom] = useState(10)
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)

  // Generar posiciones de vehículos de forma estable usando useMemo
  const vehiclePositions = useMemo(() => {
    return vehicles.map((vehicle) => ({
      ...vehicle,
      position: {
        x: 20  * 60,
        y: 20  * 60
      }
    }))
  }, [vehicles]) // Solo se regenera si vehicles cambia

  const getStatusColor = (status: string) => {
    const colors = {
      'Activo': 'bg-success-500',
      'En mantenimiento': 'bg-warning-500',
      'Inactivo': 'bg-slate-400'
    }
    return colors[status as keyof typeof colors] || colors['Inactivo']
  }

  const getStatusPulse = (status: string) => {
    return status === 'Activo' ? 'animate-pulse' : ''
  }

  const stats = [
    { label: 'Vehículos Activos', value: vehicles.filter(v => v.status === 'Activo').length, icon: Truck, color: 'success' },
    { label: 'Rutas Activas', value: routes.filter(r => r.status === 'Activa').length, icon: Navigation, color: 'info' },
    { label: 'Conductores En Ruta', value: drivers.filter(d => d.status === 'En ruta').length, icon: Activity, color: 'warning' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Mapa de Flota</h2>
          <p className="text-sm text-slate-500">Visualización de vehículos en tiempo real</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 bg-white/80 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <RefreshCw className="w-4 h-4 text-slate-600" />
          </button>
          <button className="p-2 bg-white/80 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Layers className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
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

      {/* Map Container */}
      <motion.div 
        className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl p-4 relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
          <button 
            onClick={() => setZoom(Math.min(zoom + 1, 15))}
            className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shadow-lg"
          >
            <ZoomIn className="w-4 h-4 text-slate-600" />
          </button>
          <button 
            onClick={() => setZoom(Math.max(zoom - 1, 5))}
            className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shadow-lg"
          >
            <ZoomOut className="w-4 h-4 text-slate-600" />
          </button>
          <button className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shadow-lg">
            <Target className="w-4 h-4 text-slate-600" />
          </button>
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-white border border-slate-200 rounded-lg p-3 shadow-lg z-10">
          <p className="text-xs font-medium text-slate-700 mb-2">Leyenda</p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse" />
              <span className="text-xs text-slate-600">Vehículo Activo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-warning-500 rounded-full" />
              <span className="text-xs text-slate-600">En Mantenimiento</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-slate-400 rounded-full" />
              <span className="text-xs text-slate-600">Inactivo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-accent-500 rounded-full" />
              <span className="text-xs text-slate-600">Ruta Activa</span>
            </div>
          </div>
        </div>

        {/* Map Display - Falso mapa con cuadrícula */}
        <div className="relative w-full h-[500px] bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden">
          {/* Cuadrícula del mapa */}
          <div className="absolute inset-0" style={{ 
            backgroundImage: `
              linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }} />

          {/* Ciudades simuladas */}
          <div className="absolute inset-0">
            {/* Madrid */}
            <div className="absolute" style={{ top: '45%', left: '45%' }}>
              <div className="relative">
                <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 whitespace-nowrap">Madrid</span>
              </div>
            </div>
            
            {/* Barcelona */}
            <div className="absolute" style={{ top: '30%', left: '65%' }}>
              <div className="relative">
                <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 whitespace-nowrap">Barcelona</span>
              </div>
            </div>
            
            {/* Bilbao */}
            <div className="absolute" style={{ top: '20%', left: '35%' }}>
              <div className="relative">
                <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 whitespace-nowrap">Bilbao</span>
              </div>
            </div>
            
            {/* Valencia */}
            <div className="absolute" style={{ top: '55%', left: '55%' }}>
              <div className="relative">
                <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 whitespace-nowrap">Valencia</span>
              </div>
            </div>
            
            {/* Sevilla */}
            <div className="absolute" style={{ top: '70%', left: '30%' }}>
              <div className="relative">
                <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 whitespace-nowrap">Sevilla</span>
              </div>
            </div>
          </div>

          {/* Rutas simuladas */}
          <svg className="absolute inset-0 w-full h-full">
            {/* Ruta Madrid - Barcelona */}
            <line x1="45%" y1="45%" x2="65%" y2="30%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
            {/* Ruta Bilbao - Madrid */}
            <line x1="35%" y1="20%" x2="45%" y2="45%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
            {/* Ruta Valencia - Sevilla */}
            <line x1="55%" y1="55%" x2="30%" y2="70%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
          </svg>

          {/* Vehículos en el mapa */}
          {vehiclePositions.map((vehicle) => {
            const isActive = vehicle.status === 'Activo'
            const isSelected = selectedVehicle === vehicle.id
            return (
              <motion.div
                key={vehicle.id}
                className="absolute cursor-pointer"
                style={{ 
                  top: `${vehicle.position.y}%`, 
                  left: `${vehicle.position.x}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                whileHover={{ scale: 1.2 }}
                onClick={() => setSelectedVehicle(selectedVehicle === vehicle.id ? null : vehicle.id)}
              >
                <div className="relative">
                  <div className={`w-6 h-6 rounded-full ${getStatusColor(vehicle.status)} flex items-center justify-center ${getStatusPulse(vehicle.status)} ${isSelected ? 'ring-2 ring-accent-500 ring-offset-2' : ''}`}>
                    <Truck className="w-3 h-3 text-white" />
                  </div>
                  {isActive && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-0.5 rounded text-[10px] shadow-lg border border-slate-200">
                      {vehicle.plate}
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}

          {/* Control de zoom en el mapa */}
          <div className="absolute bottom-4 right-4 text-xs text-slate-400 bg-white px-2 py-1 rounded shadow">
            Zoom: {zoom}x
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Map