'use client'
import React, { useContext, useEffect } from 'react'
import { ViewProps } from '../Modelos/View';
import { useState } from 'react';
import { Carrito } from '../Modelos/Carrito';
import { contextCarrito } from '../Context/ContextCarrito';


//props
//delcarar contexto
//exportar contexto


export default function ProvidersCarrito({ children }: ViewProps) {

  const [carrito, setCarrito] = useState<Carrito[]>([]);

  const [productoCarrito, setProductoCarrito] = useState<Carrito[]>([]);

  function agregarCarrito(producto: Carrito) {
    setProductoCarrito([...productoCarrito, producto]);
  }

  async function agregarProducto(producto: Carrito, opcion: number) {
    //setProductoCarrito([...productoCarrito, producto]);

    // 🔥 CORRECCIÓN: Se calcula el ISV (15%) requerido por la BD antes de hacer el envío de los datos
    const dataToSend = {
      ...producto,
      isvProducto: Number(producto.precioProducto) * 0.15
    };


    if (opcion === 1) {

      const response = await fetch('http://localhost:5000/carrito', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend), // <-- Se envía el objeto corregido con su ISV
      });
      if (response.ok) {
        const data = await response.json();
        //setProductoCarrito(data.data);
        obtenerProductos();

        alert('Producto agregado correctamente');
      }
      else {
        console.log('Error al agregar el producto');
      }

    }
    else {
      const response = await fetch(`http://localhost:5000/carrito/${producto.idcarrito}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend), // <-- Se envía el objeto corregido con su ISV
      });
      if (response.ok) {
        obtenerProductos();
        alert('Producto actualizado correctamente');
      }
      else {
        console.log('Error al actualizar el producto');
      }

    }
  }

  async function obtenerProductos() {
    try {
      const response = await fetch('http://localhost:5000/carrito');
      const data = await response.json();
      // 🔥 CORRECCIÓN: Respaldo con || [] para evitar que Next.js falle si la base de datos está vacía
      setCarrito(data.data || []);
    } catch (error) {
      console.error("Error al conectar con el servidor:", error);
    }
  }

  async function eliminarProducto(id: number) {
    const response = await fetch(`http://localhost:5000/carrito/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      obtenerProductos();
      alert('Producto eliminado correctamente');
    }
  }



  useEffect(() => {
    obtenerProductos();
  }, []);


  return (
    <div>
      <contextCarrito.Provider value={{ carrito, productoCarrito, agregarCarrito, obtenerProductos, agregarProducto, eliminarProducto }}>
        {children}
      </contextCarrito.Provider>

    </div>
  )
}

export function useContextCarrito() {
  return useContext(contextCarrito);
}