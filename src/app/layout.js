import './globals.css'
import { Inter } from 'next/font/google'
import { CartProvider } from '@/hooks/useCart'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'NeoTech - Tienda de Componentes de Computadoras',
  description: 'La mejor tienda de componentes de computadoras y laptops en San Martín Jilotepeque, Chimaltenango. Encuentra los mejores productos de tecnología.',
  keywords: 'componentes computadoras, laptops, tecnología, Guatemala, Chimaltenango',
  authors: [{ name: 'NeoTech' }],
  creator: 'NeoTech',
  publisher: 'NeoTech',
  robots: 'index, follow',
  openGraph: {
    title: 'NeoTech - Tienda de Componentes de Computadoras',
    description: 'La mejor tienda de componentes de computadoras y laptops en San Martín Jilotepeque, Chimaltenango.',
    url: 'https://neotech.com.gt',
    siteName: 'NeoTech',
    images: [
      {
        url: '/logo/NeoTech.png',
        width: 800,
        height: 600,
        alt: 'NeoTech Logo',
      },
    ],
    locale: 'es_GT',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/logo/NeoTech.png" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossorigin="anonymous" referrerpolicy="no-referrer" />
      </head>
      <body className={inter.className} style={{ minHeight: '100vh', backgroundColor: 'var(--white)' }}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}