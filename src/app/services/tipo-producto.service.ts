import { Injectable } from '@angular/core';
import { SoapClientService } from './soap-client.service';
import { TipoProducto } from '../models/tipo-producto.model';

@Injectable({ providedIn: 'root' })
export class TipoProductoService {
  private url = 'http://localhost:5103/TipoProductoService.svc';
  private interface = 'ITipoProductoService';

  constructor(private soapClient: SoapClientService) { }

  async listarTipos(): Promise<TipoProducto[]> {
    const res = await this.soapClient.callSoapMethod(this.url, this.interface, 'ListarTipos');
    const data = res?.listarTiposResponse?.listarTiposResult?.tipoProducto;
    if (!data) return [];
    return Array.isArray(data) ? data : [data];
  }

  async insertarTipo(t: TipoProducto): Promise<boolean> {
    try {
      const payload = { tipoProducto: { id: 0, tipo: t.tipo } };
      await this.soapClient.callSoapMethod(this.url, this.interface, 'InsertarTipo', payload);
      return true;
    } catch (err) {
      console.error('Error insertarTipo', err);
      return false;
    }
  }

  async actualizarTipo(t: TipoProducto): Promise<boolean> {
    try {
      const payload = { tipoProducto: { id: t.id, tipo: t.tipo } };
      await this.soapClient.callSoapMethod(this.url, this.interface, 'ActualizarTipo', payload);
      return true;
    } catch (err) {
      console.error('Error actualizarTipo', err);
      return false;
    }
  }

  async eliminarTipo(id: number): Promise<boolean> {
    try {
      await this.soapClient.callSoapMethod(this.url, this.interface, 'EliminarTipo', { id });
      return true;
    } catch (err) {
      console.error('Error eliminarTipo', err);
      return false;
    }
  }
}
