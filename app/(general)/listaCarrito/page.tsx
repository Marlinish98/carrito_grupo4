'use client'
import React from 'react'
import { useContextCarrito } from '@/app/Providers/ProvidersCarrito'
import CardCarrito from '@/app/componentes/CardCarrito'
import { Carrito } from '@/app/Modelos/Carrito'
import BotonPagar from '@/app/componentes/Botonpagar'

export default function Page() {
  const { carrito } = useContextCarrito()

  // Agrupar órdenes de compra únicas para renderizar los botones de pago específicos
  const ordenes = [...new Set(carrito.map(p => p.ordenCompra))]

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Tu Carrito de Compras</h1>

      {carrito.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {carrito.map((item: Carrito) => (
              <CardCarrito key={item.idcarrito} {...item} />
            ))}
          </div>

          <div className="mt-12 bg-gray-50 rounded-2xl p-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Sección de Pagos por Orden</h3>
            <div className="flex flex-wrap gap-4">
              {ordenes.map((orden) => (
                <BotonPagar key={orden} ordenCompra={orden} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
          <p className="text-xl text-gray-500 font-medium">No tienes productos en tu carrito actualmente.</p>
        </div>
      )}
    </div>
  )
}