import { Producto } from './producto.model';

export interface TipoProducto {
  id: number;
  tipo: string;
  productos?: Producto[];
}
