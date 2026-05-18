'use client'
import React from 'react'
import { useContextCarrito } from '../Providers/ProvidersCarrito'

export default function BotonPagar({ ordenCompra }: { ordenCompra: number }) {
  const { carrito } = useContextCarrito()

  function pagar() {
    let total = 0
    
    carrito.forEach(p => {
      if (p.ordenCompra === ordenCompra) {
        // Punto 5: Sumar precioProducto + isvProducto
        total += p.precioProducto + p.isvProducto;
      }
    })

    alert(`Orden de Compra #${ordenCompra}\nTotal Neto a Pagar: L. ${total.toFixed(2)}`)
  }

  return (
    <button 
      className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow transition-all transform hover:-translate-y-0.5" 
      onClick={pagar}
    >
      Pagar Orden #{ordenCompra}
    </button>
  )
}