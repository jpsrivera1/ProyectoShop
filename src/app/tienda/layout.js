'use client';

import { CartProvider } from '@/hooks/useCart';

export default function TiendaLayout({ children }) {
  return (
    <CartProvider>
      {children}
    </CartProvider>
  );
}