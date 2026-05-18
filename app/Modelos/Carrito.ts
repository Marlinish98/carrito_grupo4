export interface Carrito {
    idcarrito?: number;
    idproducto: number;
    isvProducto: number;
    ordenCompra: number;
    nombreProducto: string;
    precioProducto: number;
    totalPagar?:number;
}