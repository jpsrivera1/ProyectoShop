'use client';

import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Nosotros from '@/components/Nosotros'
import Productos from '@/components/Productos'
import Contacto from '@/components/Contacto'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh' }}>
      <Header />
      <Hero />
      <Nosotros />
      <Productos />
      <Contacto />
      <Footer />
    </main>
  )
}