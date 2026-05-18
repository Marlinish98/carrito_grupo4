'use client'

import React, { createContext, useEffect, useState } from 'react'
import { Carrito } from '../Modelos/Carrito'

export const contextCarrito = createContext({
  carrito: [] as Carrito[],
  productoCarrito: [] as Carrito[],
  agregarCarrito: (producto: Carrito) => {},
  obtenerProductos: () => {},
  agregarProducto: (producto: Carrito, opcion: number) => {},
  eliminarProducto: (id: number) => {},
  eliminarDelCarrito: (id: number) => {},
  pagarOrden: (ordenCompra: number) => {},
})