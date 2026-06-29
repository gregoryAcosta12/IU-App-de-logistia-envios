'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../app/globals.css'
import { 
  LayoutDashboard,
  Truck,
  Users,
  MapPin,
  Package,
  BarChart3,
  Bell,
  Search,
  User,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react'
import Dashboard from '../app/components/Dashboard'
import Vehicles from './components/Vehicles'
import Drivers from './components/Drivers'
import Routes from './components/Routes'
import Map from './components/Map'
import Deliveries from './components/Deliveries'
import Analytics from './components/Analytics'
import Notifications from './components/Notifications'
import QuickActions from './components/QuickActions'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'vehicles', label: 'Vehículos', icon: Truck },
    { id: 'drivers', label: 'Conductores', icon: Users },
    { id: 'routes', label: 'Rutas', icon: MapPin },
    { id: 'map', label: 'Mapa', icon: MapPin },
    { id: 'deliveries', label: 'Entregas', icon: Package },
    { id: 'analytics', label: 'Analíticas', icon: BarChart3 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50">
        <div className="px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-lg shadow-slate-900/10">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800">Logistics Dashboard</h1>
                <p className="text-xs text-slate-500">Sistema de Transporte</p>
              </div>
            </div>

            <nav className="hidden lg:flex items-center gap-1 ml-8">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2
                      ${activeTab === tab.id 
                        ? 'bg-slate-200/50 text-slate-800' 
                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar..."
                className="bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200 w-48"
              />
            </div>

            <Notifications />

            <button className="p-2 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors">
              <User className="w-5 h-5 text-slate-600" />
            </button>

            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-success-50 border border-success-200">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-success-600">Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-72 bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                    <Package className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">Logistics</h2>
                    <p className="text-xs text-slate-500">Dashboard</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>
              <nav className="p-4 space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id)
                        setIsSidebarOpen(false)
                      }}
                      className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-3
                        ${activeTab === tab.id 
                          ? 'bg-slate-100 text-slate-800' 
                          : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                      <Icon className="w-5 h-5" />
                      {tab.label}
                    </button>
                  )
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="p-4 md:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && (
              <>
                <Dashboard />
                <div className="mt-6">
                  <QuickActions />
                </div>
              </>
            )}
            {activeTab === 'vehicles' && <Vehicles />}
            {activeTab === 'drivers' && <Drivers />}
            {activeTab === 'routes' && <Routes />}
            {activeTab === 'map' && <Map />}
            {activeTab === 'deliveries' && <Deliveries />}
            {activeTab === 'analytics' && <Analytics />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}