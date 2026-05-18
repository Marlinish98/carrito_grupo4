'use client'
import React, { useState } from 'react'
import { useContextCarrito } from '@/app/Providers/ProvidersCarrito'
import { Carrito } from '@/app/Modelos/Carrito'

export default function Page() {

  const { agregarProducto, carrito, eliminarProducto } = useContextCarrito()

  const [idcarrito, setIdcarrito] = useState<number | undefined>()
  const [idproducto, setIdproducto] = useState<number>(0)
  const [nombreProducto, setNombreProducto] = useState('')
  const [precioProducto, setPrecioProducto] = useState(0)
  const [ordenCompra, setOrdenCompra] = useState(0)
  const [modoEdicion, setModoEdicion] = useState(false)

  function guardar() {
    if (!nombreProducto || precioProducto <= 0 || ordenCompra <= 0) return

    const producto: Carrito = {
      idcarrito,
      idproducto,
      nombreProducto,
      precioProducto,
      isvProducto: precioProducto * 0.15,
      ordenCompra
    }

    agregarProducto(producto, modoEdicion ? 2 : 1)
    limpiar()
  }

  function seleccionar(item: Carrito) {
    setIdcarrito(item.idcarrito)
    setIdproducto(item.idproducto ?? 0)
    setNombreProducto(item.nombreProducto)
    setPrecioProducto(item.precioProducto)
    setOrdenCompra(item.ordenCompra)
    setModoEdicion(true)
  }

  function limpiar() {
    setIdcarrito(undefined)
    setIdproducto(0)
    setNombreProducto('')
    setPrecioProducto(0)
    setOrdenCompra(0)
    setModoEdicion(false)
  }

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm h-fit">
        <h2 className="text-2xl font-bold text-gray-900 mb-5">
          {modoEdicion ? 'Editar Item' : 'Agregar al Carrito'}
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">ID Producto</label>
            <input
              type="number"
              value={idproducto}
              onChange={(e) => setIdproducto(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-lg p-2.5 text-black"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre Producto</label>
            <input
              value={nombreProducto}
              onChange={(e) => setNombreProducto(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2.5 text-black"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Precio (L.)</label>
            <input
              type="number"
              value={precioProducto}
              onChange={(e) => setPrecioProducto(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-lg p-2.5 text-black"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Orden de Compra</label>
            <input
              type="number"
              value={ordenCompra}
              onChange={(e) => setOrdenCompra(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-lg p-2.5 text-black"
            />
          </div>

          <div className="flex gap-3 pt-2">

            <button
              onClick={guardar}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              {modoEdicion ? 'Actualizar' : 'Guardar en BD'}
            </button>

            {modoEdicion && (
              <button
                onClick={limpiar}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-lg"
              >
                Cancelar
              </button>
            )}

          </div>

        </div>
      </div>

      <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-left">
            <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Producto</th>
                <th className="px-6 py-4">Precio Base</th>
                <th className="px-6 py-4">ISV (15%)</th>
                <th className="px-6 py-4">Orden</th>
                <th className="px-6 py-4 text-center">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
              {carrito.map(item => (
                <tr key={item.idcarrito} className="hover:bg-gray-50 transition-colors">

                  <td className="px-6 py-4 font-medium text-gray-900">
                    {item.nombreProducto}
                  </td>

                  <td className="px-6 py-4">
                    L. {Number(item.precioProducto).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-red-500">
                    L. {Number(item.isvProducto).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 font-mono">
                    #{item.ordenCompra}
                  </td>

                  <td className="px-6 py-4 flex justify-center gap-3">

                    <button
                      onClick={() => seleccionar(item)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => item.idcarrito && eliminarProducto(item.idcarrito)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Eliminar
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}