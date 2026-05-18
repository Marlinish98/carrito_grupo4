'use client'

import React from 'react'
import { useContextCarrito } from '@/app/Providers/ProvidersCarrito'
import CardCarrito from '@/app/componentes/CardCarrito'
import BotonPagar from '@/app/componentes/Botonpagar'
import { Carrito } from '@/app/Modelos/Carrito'

export default function CarritoPage() {

  const {
    productoCarrito,
    eliminarDelCarrito
  } = useContextCarrito()

  const ordenes = [
    ...new Set(productoCarrito.map(p => p.ordenCompra))
  ]

  return (

    <div className="max-w-5xl mx-auto p-6">

      {productoCarrito.length > 0 ? (

        <>
          <div className="space-y-4">
            {productoCarrito.map((item: Carrito) => (
              <div key={item.idcarrito}>
                <CardCarrito {...item} />  
                <div className="flex justify-end mt-2">
                  <button
                    onClick={() =>
                      item.idcarrito &&
                      eliminarDelCarrito(item.idcarrito)
                    }
                    className="text-sm text-red-600 hover:text-red-800 font-medium"
                  >
                    Quitar del carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-3 mt-6 flex-wrap">
            {ordenes.map(orden => (
              <BotonPagar
                key={orden}
                ordenCompra={orden}
              />
            ))}
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500">
          No hay productos en el carrito
        </p>
      )}
    </div>
  )
}