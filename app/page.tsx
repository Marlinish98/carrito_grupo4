'use client'
import Image from "next/image";
import ProviderCarrito from "./Providers/ProvidersCarrito";
import NavBar from "./componentes/NavBar";
import CardCarrito from "./componentes/CardCarrito";
import { useRouter } from 'next/navigation'
import Link from "next/link";

export default function Home() {
  const router= useRouter()

  function iniciarSesion() {
    console.log("Iniciar sesión");
    router.push("/listaCarrito");
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white text-black">
        <h1>Pagina principal</h1>

        <form className="form-control">
          <h3>Iniciar sesión</h3>
          <input type="email" placeholder="Email" className="form-control" /> <br />
          <input type="password" placeholder="Contraseña" className="form-control" /> <br />
          <button type="button" className="btn btn-primary" onClick={iniciarSesion}>Iniciar sesión</button>
        </form>
     <Link href="/listaCarrito" className="btn btn-warning"></Link>
    </div>
  );
}
