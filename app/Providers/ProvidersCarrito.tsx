'use client'

import React, { useContext, useEffect, useState } from 'react'
import { Carrito } from '@/app/Modelos/Carrito'
import { contextCarrito } from '@/app/Context/ContextCarrito'

export default function ProvidersCarrito({ children }: any) {

  const [carrito, setCarrito] = useState<Carrito[]>([])
  const [productoCarrito, setProductoCarrito] = useState<Carrito[]>([])
  
  async function obtenerProductos() {
    try {
      const res = await fetch('http://localhost:5000/carrito')
      const data = await res.json()
      setCarrito(data.data || [])
    } catch (error) {
      console.log(error)
    }
  }

  async function agregarProducto(producto: Carrito, opcion: number) {

    const dataToSend = {
      ...producto,
      isvProducto: Number(producto.precioProducto) * 0.15
    }

    if (opcion === 1) {
      await fetch('http://localhost:5000/carrito', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend),
      })
    } else {
      await fetch(`http://localhost:5000/carrito/${producto.idcarrito}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend),
      })
    }

    obtenerProductos()
  }

  async function eliminarProducto(id: number) {
    await fetch(`http://localhost:5000/carrito/${id}`, {
      method: 'DELETE',
    })

    obtenerProductos()
  }

function agregarCarrito(producto: Carrito) {
  setProductoCarrito(prev => [
    ...prev,
    { ...producto, idcarrito: Date.now() }
  ])
}

  function eliminarDelCarrito(id: number) {
    setProductoCarrito(prev =>
      prev.filter(item => item.idcarrito !== id)
    )
  }
  function pagarOrden(ordenCompra: number) {

    const productosOrden = productoCarrito.filter(
      p => p.ordenCompra === ordenCompra
    )

    const total = productosOrden.reduce(
      (acc, p) => acc + (p.precioProducto + p.isvProducto),
      0
    )

    alert(
      `Orden #${ordenCompra}\nTotal a pagar: L. ${total.toFixed(2)}`
    )

    setProductoCarrito(prev =>
      prev.filter(p => p.ordenCompra !== ordenCompra)
    )
  }

  useEffect(() => {
    obtenerProductos()
  }, [])

  return (
    <contextCarrito.Provider
      value={{
        carrito,
        productoCarrito,
        agregarCarrito,
        eliminarDelCarrito,
        eliminarProducto,
        agregarProducto,
        obtenerProductos,
        pagarOrden
      }}
    >
      {children}
    </contextCarrito.Provider>
  )
}

export function useContextCarrito() {
  return useContext(contextCarrito)
}