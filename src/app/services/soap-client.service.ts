import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SoapClientService {
  constructor(private http: HttpClient) { }

  /**
   * Realiza una petición SOAP genérica
   * @param url URL del servicio .svc o .asmx
   * @param interfaceName Nombre de la interfaz (ej. IService1)
   * @param methodName Nombre del método a llamar
   * @param params Objeto con los parámetros de entrada
   */
  async callSoapMethod(url: string, interfaceName: string, methodName: string, params: any = null): Promise<any> {
    const methodBody = this.buildMethodBody(methodName, params);

    const envelope = `
      <soapenv:Envelope
        xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
        xmlns:tem="http://tempuri.org/"
        xmlns:ns="http://schemas.datacontract.org/2004/07/models">
        <soapenv:Header/>
        <soapenv:Body>
          ${methodBody}
        </soapenv:Body>
      </soapenv:Envelope>`;

    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': `http://tempuri.org/${interfaceName}/${methodName}`
    });

    try {
      const responseXml = await firstValueFrom(
        this.http.post(url, envelope, { headers, responseType: 'text' })
      );
      return this.parseXmlWithNativeDOM(responseXml, methodName);
    } catch (error) {
      console.error('Error en la llamada SOAP:', error);
      throw error;
    }
  }

  private buildMethodBody(methodName: string, params: any): string {
    let body = `<tem:${methodName}>`;
    if (params) {
      body += this.jsonToXml(params);
    }
    body += `</tem:${methodName}>`;
    return body;
  }

  private jsonToXml(obj: any, isNested: boolean = false): string {
    let xml = '';
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        // Capitalizamos la primera letra para compatibilidad con C#
        const capKey = key.charAt(0).toUpperCase() + key.slice(1);
        const prefix = isNested ? 'ns' : 'tem';

        if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
          xml += `<${prefix}:${capKey}>${this.jsonToXml(value, true)}</${prefix}:${capKey}>`;
        } else if (Array.isArray(value)) {
          // Manejo básico de listas si el servicio lo requiere
          value.forEach(item => {
            xml += `<${prefix}:${capKey}>${this.jsonToXml(item, true)}</${prefix}:${capKey}>`;
          });
        } else {
          xml += `<${prefix}:${capKey}>${value ?? ''}</${prefix}:${capKey}>`;
        }
      }
    }
    return xml;
  }

  private parseXmlWithNativeDOM(xmlString: string, methodName: string): any {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, "text/xml");

    // Buscamos el nodo de respuesta (usualmente NombreMetodoResponse)
    const responseNodeName = `${methodName}Response`;
    const resultNodeName = `${methodName}Result`;

    // Intentamos obtener el Body independientemente del prefijo (s:Body, soapenv:Body, etc)
    const body = xmlDoc.getElementsByTagNameNS("*", "Body")[0];
    if (!body) return null;

    const responseNode = body.getElementsByTagNameNS("*", responseNodeName)[0] || body.firstChild;
    const resultNode = responseNode?.nodeType === 1 ?
                       (responseNode.getElementsByTagNameNS("*", resultNodeName)[0] || responseNode) :
                       responseNode;

    return this.xmlToJson(resultNode);
  }

  private xmlToJson(node: any): any {
    // Si es un nodo de texto, devolver el valor
    if (node.nodeType === 3 || node.nodeType === 4) {
      return node.nodeValue.trim();
    }

    const obj: any = {};
    if (node.nodeType === 1 && node.hasChildNodes()) {
      for (let i = 0; i < node.childNodes.length; i++) {
        const item = node.childNodes.item(i);

        // Ignorar nodos de texto vacíos entre etiquetas
        if (item.nodeType === 3 && !item.nodeValue.trim()) continue;

        let name = item.nodeName.includes(':') ? item.nodeName.split(':')[1] : item.nodeName;
        // CamelCase para el JSON resultante
        name = name.charAt(0).toLowerCase() + name.slice(1);

        const value = this.xmlToJson(item);

        if (obj[name] === undefined) {
          obj[name] = value;
        } else {
          if (!Array.isArray(obj[name])) {
            obj[name] = [obj[name]];
          }
          obj[name].push(value);
        }
      }
    }

    // Si el objeto está vacío pero tenía contenido de texto, devolver el texto
    const keys = Object.keys(obj);
    if (keys.length === 0) return node.textContent;

    return obj;
  }
}
