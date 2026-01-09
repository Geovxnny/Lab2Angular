import { Injectable } from '@angular/core';
import { SoapClientService } from './soap-client.service';
import { Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private url = 'http://localhost:5103/ProductoService.svc';
  private interface = 'IProductoService';

  constructor(private soapClient: SoapClientService) { }

  async listarProductos(): Promise<Producto[]> {
    const res = await this.soapClient.callSoapMethod(this.url, this.interface, 'ListarProductos');
    const data = res?.listarProductosResponse?.listarProductosResult?.producto;
    if (!data) return [];
    return Array.isArray(data) ? data : [data];
  }

  async insertarProducto(p: Producto) {
    const payload = { producto: { id: 0, idTipo: p.idTipo, descripcion: p.descripcion, valor: p.valor, costo: p.costo } };
    return await this.soapClient.callSoapMethod(this.url, this.interface, 'InsertarProducto', payload);
  }

  async actualizarProducto(p: Producto) {
    const payload = { producto: { id: p.id, idTipo: p.idTipo, descripcion: p.descripcion, valor: p.valor, costo: p.costo } };
    return await this.soapClient.callSoapMethod(this.url, this.interface, 'ActualizarProducto', payload);
  }

  async eliminarProducto(id: number) {
    return await this.soapClient.callSoapMethod(this.url, this.interface, 'EliminarProducto', { id });
  }
}
