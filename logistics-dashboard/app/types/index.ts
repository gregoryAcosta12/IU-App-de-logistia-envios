export interface Vehicle {
  id: string
  plate: string
  brand: string
  model: string
  year: number
  type: 'Camión' | 'Furgoneta' | 'Vehículo' | 'Motocicleta'
  status: 'Activo' | 'En mantenimiento' | 'Inactivo'
  driverId: string | null
  capacity: number
  fuelType: 'Gasolina' | 'Diésel' | 'Eléctrico'
  lastMaintenance: string
  nextMaintenance: string
  location: {
    lat: number
    lng: number
  }
  odometer: number
}

export interface Driver {
  id: string
  name: string
  email: string
  phone: string
  license: string
  experience: number
  status: 'Disponible' | 'En ruta' | 'Descanso' | 'Vacaciones'
  vehicleId: string | null
  rating: number
  trips: number
  address: string
  emergencyContact: string
  certifications: string[]
}

export interface Route {
  id: string
  name: string
  origin: string
  destination: string
  distance: number
  estimatedTime: number
  status: 'Activa' | 'Pendiente' | 'Completada' | 'Cancelada'
  driverId: string
  vehicleId: string
  stops: RouteStop[]
  startDate: string
  endDate: string
  progress: number
}

export interface RouteStop {
  id: string
  location: string
  lat: number
  lng: number
  type: 'Carga' | 'Descarga' | 'Parada'
  time: string
  order: number
}

export interface Delivery {
  id: string
  routeId: string
  packageId: string
  clientName: string
  clientAddress: string
  status: 'Pendiente' | 'En ruta' | 'Entregado' | 'Retrasado' | 'Cancelado'
  estimatedTime: string
  deliveredAt: string | null
  signature: string | null
  notes: string
  priority: 'Alta' | 'Media' | 'Baja'
}

export interface Notification {
  id: string
  type: 'info' | 'warning' | 'success' | 'error'
  title: string
  message: string
  time: string
  read: boolean
}