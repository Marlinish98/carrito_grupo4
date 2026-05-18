'use client'

import React from 'react'
import { useContextCarrito } from '@/app/Providers/ProvidersCarrito'

export default function CarritoPage() {

  const {
    carrito,
    eliminarProducto,
    agregarCarrito
  } = useContextCarrito()

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Lista de Productos
      </h1>
      {carrito.length === 0 && (
        <p className="text-gray-500">
          No hay productos
        </p>
      )}

      <div className="space-y-4">
        {carrito.map(item => (
          <div
            key={item.idcarrito}
            className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition"
          >
            <div>
              <h2 className="font-bold text-lg text-gray-900">
                {item.nombreProducto}
              </h2>
              <p className="text-gray-700">
                <span className="font-semibold">Precio:</span>{' '}
                L. {item.precioProducto}
              </p>
              <p className="text-rose-600">
                <span className="font-semibold">ISV:</span>{' '}
                L. {item.isvProducto}
              </p>
              <p className="text-sm text-gray-500">
                Orden #{item.ordenCompra}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => agregarCarrito(item)}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium transition">
                Agregar </button>

              <button
                onClick={() =>
                  item.idcarrito && eliminarProducto(item.idcarrito)
                }
                className="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-medium transition"
              >
                Eliminar
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}