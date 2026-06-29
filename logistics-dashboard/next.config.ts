/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', 
  

  images: {
    unoptimized: true,
  },
  

  turbopack: {
    root: process.cwd(),
  },
  

  trailingSlash: true,
  distDir: 'out',  
}

module.exports = nextConfig