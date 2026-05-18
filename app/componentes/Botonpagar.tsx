'use client'

import React from 'react'
import { useContextCarrito } from '../Providers/ProvidersCarrito'

export default function BotonPagar({ordenCompra}: {ordenCompra: number}) {

  const {pagarOrden} = useContextCarrito()

  return (
    <button
      className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-lg"
      onClick={() => pagarOrden(ordenCompra)}
    >
      Cancelar pedidos con numero {ordenCompra}
    </button>
  )
}