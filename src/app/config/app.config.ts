/**
 * Configuración de la aplicación
 * Centraliza URLs y configuraciones globales
 */

export const AppConfig = {
  // URL Base del Backend SOAP
  soapBaseUrl: 'http://localhost:5000',

  // URLs de los servicios SOAP
  services: {
    producto: {
      wsdl: 'http://localhost:5000/ProductoService.svc?wsdl',
      name: 'IProductoService'
    },
    tipoProducto: {
      wsdl: 'http://localhost:5000/TipoProductoService.svc?wsdl',
      name: 'ITipoProductoService'
    }
  },

  // Configuración de la aplicación
  app: {
    title: 'Gestión de Productos SOA',
    version: '1.0.0',
    environment: 'development'
  },

  // Timeouts y reintentos
  soap: {
    timeout: 30000,  // 30 segundos
    retries: 3       // Número de reintentos
  }
};

/**
 * Funciones útiles para la configuración
 */
export function getServiceConfig(serviceName: 'producto' | 'tipoProducto') {
  return AppConfig.services[serviceName];
}

export function updateSoapUrl(newUrl: string) {
  AppConfig.soapBaseUrl = newUrl;
  AppConfig.services.producto.wsdl = `${newUrl}/ProductoService.svc?wsdl`;
  AppConfig.services.tipoProducto.wsdl = `${newUrl}/TipoProductoService.svc?wsdl`;
}
