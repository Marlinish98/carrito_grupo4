'use client'
import Link from 'next/link'
import React from 'react'
import { useContextCarrito } from '../Providers/ProvidersCarrito';

export default function NavBar() {
  const { productoCarrito } = useContextCarrito();

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link className="text-xl font-black tracking-wider text-blue-400" href="/">
          APLICACION GRUPO 4
        </Link>

        <div className="flex items-center space-x-6">
          <Link className="hover:text-blue-400 transition-colors font-medium" href="/">
            Home
          </Link>
          <Link className="hover:text-blue-400 transition-colors font-medium" href="/carrito">
            Lista de Productos
          </Link>
          <Link className="hover:text-blue-400 transition-colors font-medium" href="/administrar">
            Administrar Productos
          </Link>

          <Link href="/listaCarrito">
            <button className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all shadow'>
              Carrito
              <span className="bg-white text-slate-900 text-xs font-black px-2 py-0.5 rounded-full">
                {productoCarrito.length}
              </span>
            </button>
          </Link>
        </div>
      </div>
    </nav>
  )
}