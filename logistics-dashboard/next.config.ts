/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // <-- Esto habilita la exportación estática
  
  // Configuración para imágenes (si usas imágenes locales)
  images: {
    unoptimized: true,
  },
  
  // Configuración para Turbopack
  turbopack: {
    root: process.cwd(),
  },
  
  // Otras configuraciones opcionales
  trailingSlash: true,
  distDir: 'out',  // Nombre de la carpeta de salida (opcional, por defecto es 'out')
}

module.exports = nextConfig