'use client'
import React from 'react'
import { Carrito } from '../Modelos/Carrito';
import { useContextCarrito } from '../Providers/ProvidersCarrito';

export default function CardCarrito(producto: Carrito) {
    const { eliminarDelCarrito } = useContextCarrito()

    return (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5 flex flex-col justify-between h-full hover:shadow-lg transition-shadow">
            <div>
                <h5 className="text-xl font-bold text-gray-800 mb-2">
                    {producto.nombreProducto}
                </h5>
                <div className="space-y-1 text-sm text-gray-600">
                    <p><span className="font-semibold text-gray-700">Precio:</span> L. {producto.precioProducto.toFixed(2)}</p>
                    <p><span className="font-semibold text-gray-700">ISV (15%):</span> L. {producto.isvProducto.toFixed(2)}</p>
                    <p><span className="font-semibold text-gray-700">Orden de Compra:</span> #{producto.ordenCompra}</p>
                    <p>Total: L. {(producto.precioProducto + producto.isvProducto).toFixed(2)}</p>
                </div>
            </div>

            <div className="mt-4">
                <button
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                    onClick={() =>
                        producto.idcarrito &&
                        eliminarDelCarrito(producto.idcarrito)
                    }
                >
                    Eliminar del Carrito
                </button>
            </div>
        </div>
    )
}