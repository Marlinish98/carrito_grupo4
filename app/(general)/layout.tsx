import NavBar from "@/app/componentes/NavBar";
import ProviderCarrito from "@/app/Providers/ProvidersCarrito";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      
        <ProviderCarrito>
        <NavBar />
        {children}
        </ProviderCarrito>
        
     
    </div>
  );
}
