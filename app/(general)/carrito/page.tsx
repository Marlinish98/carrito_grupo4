'use client'
import React from 'react'
import { useContextCarrito } from '@/app/Providers/ProvidersCarrito'
import CardCarrito from '@/app/componentes/CardCarrito'
import { Carrito } from '@/app/Modelos/Carrito'
import BotonPagar from '@/app/componentes/Botonpagar'

export default function Page() {

  const { productoCarrito } = useContextCarrito()

  const ordenes = [...new Set(productoCarrito.map(p => p.ordenCompra))]

  return (
    <div>
      <h1>Lista de productos</h1>

      <div className="row">

        {productoCarrito.map((item: Carrito) => (
          <div className="col-md-4" key={item.idcarrito}>
            <CardCarrito {...item} />
          </div>
        ))}

      </div>

      <hr />

      {ordenes.map((orden) => (
        <BotonPagar key={orden} ordenCompra={orden} />
      ))}

    </div>
  )
}