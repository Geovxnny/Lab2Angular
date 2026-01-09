# Gestión de Productos SOA - Cliente Angular

Cliente Angular para consumir los servicios SOAP del backend de Productos orientado a servicios.

## 📋 Descripción

Este proyecto es una aplicación Angular standalone moderna que consume servicios SOAP del backend .NET (CoreWCF) para gestionar:
- **Productos**: CRUD completo de productos con tipo, descripción, valor y costo
- **Tipos de Productos**: Gestión de categorías/tipos de productos

## 🛠️ Tecnologías

- **Angular** 20.3.0 (Standalone)
- **TypeScript** 5.9.2
- **SOAP Client** (soap.js)
- **Bootstrap CSS** personalizado
- **RxJS** 7.8.0

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── models/                    # Interfaces de datos
│   │   ├── cliente.model.ts
│   │   ├── producto.model.ts
│   │   └── tipo-producto.model.ts
│   ├── services/                  # Servicios SOAP
│   │   ├── soap-client.service.ts (Wrapper SOAP)
│   │   ├── producto.service.ts
│   │   └── tipo-producto.service.ts
│   ├── components/                # Componentes
│   │   ├── producto/
│   │   │   ├── producto-list.component.ts
│   │   │   ├── producto-list.component.html
│   │   │   └── producto-list.component.css
│   │   └── tipo-producto/
│   │       ├── tipo-producto-list.component.ts
│   │       ├── tipo-producto-list.component.html
│   │       └── tipo-producto-list.component.css
│   ├── app.ts                     # Componente raíz
│   ├── app.html                   # Template raíz (con navbar)
│   ├── app.config.ts              # Configuración providers
│   └── app.routes.ts              # Rutas
├── main.ts
├── styles.css
└── index.html
```

## 🚀 Instalación y Uso

### Requisitos Previos
- Node.js 18+ instalado
- npm o yarn
- Backend SOAP ejecutándose en `http://localhost:5000`

### Pasos de Instalación

1. **Clonar/Descargar el proyecto**
   ```bash
   cd Productos
   ```

2. **Instalar dependencias** (ya realizado)
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm start
   # o equivalente:
   ng serve
   ```

4. **Acceder a la aplicación**
   - Abre [http://localhost:4200](http://localhost:4200) en tu navegador
   - La aplicación se recargará automáticamente cuando hagas cambios

## 📖 Características

### Gestión de Productos
- ✅ Listar todos los productos con información completa
- ✅ Crear nuevos productos
- ✅ Editar productos existentes
- ✅ Eliminar productos
- ✅ Validación de datos
- ✅ Cálculo automático de ganancia (Valor - Costo)
- ✅ Modalidades para agregar/editar productos

### Gestión de Tipos de Productos
- ✅ Listar todos los tipos
- ✅ Crear nuevos tipos
- ✅ Editar tipos existentes
- ✅ Eliminar tipos
- ✅ Validación de datos requeridos

### Interfaz de Usuario
- 🎨 Diseño moderno y responsivo
- 📱 Optimizado para móviles
- 🎯 Navegación sencilla con navbar
- 📊 Tablas informativas con acciones
- 🔄 Indicadores de carga
- ⚠️ Manejo de errores con mensajes claros

## 🔧 Configuración del Backend

El cliente está configurado para consumir servicios SOAP desde:
- **URL Base**: `http://localhost:5000`
- **Servicio de Productos**: `/ProductoService.svc?wsdl`
- **Servicio de Tipos**: `/TipoProductoService.svc?wsdl`

### Cambiar la URL del Backend

Si necesitas cambiar la URL del backend, edita:

**Archivo: `src/app/services/producto.service.ts`**
```typescript
private wsdlUrl = 'http://localhost:5000/ProductoService.svc?wsdl';
```

**Archivo: `src/app/services/tipo-producto.service.ts`**
```typescript
private wsdlUrl = 'http://localhost:5000/TipoProductoService.svc?wsdl';
```

## 📝 Ejemplo de Uso

### Crear un Producto
1. Navegra a "Productos"
2. Haz clic en "Agregar Nuevo Producto"
3. Completa el formulario:
   - Selecciona un tipo
   - Ingresa la descripción
   - Ingresa valor de venta
   - Ingresa costo
4. Haz clic en "Guardar"

### Gestionar Tipos
1. Navega a "Tipos de Productos"
2. Haz clic en "Agregar Nuevo Tipo"
3. Ingresa el nombre del tipo
4. Haz clic en "Guardar"

## 🔌 Servicios SOAP

### SoapClientService
Wrapper para crear clientes SOAP y realizar llamadas.

```typescript
// Crear cliente SOAP
const client = await this.soapClient.createSoapClient(wsdlUrl);

// Llamar método
const result = await this.soapClient.callSoapMethod(
  client,
  'IProductoService',
  'ListarProductos'
);
```

### ProductoService
Maneja operaciones CRUD de productos.

```typescript
await productoService.listarProductos();
await productoService.insertarProducto(producto);
await productoService.actualizarProducto(producto);
await productoService.eliminarProducto(id);
```

### TipoProductoService
Maneja operaciones CRUD de tipos de productos.

```typescript
await tipoProductoService.listarTipos();
await tipoProductoService.insertarTipo(tipo);
await tipoProductoService.actualizarTipo(tipo);
await tipoProductoService.eliminarTipo(id);
```

## 🏗️ Componentes Principales

### ProductoListComponent
- Listar, crear, editar y eliminar productos
- Integración con TipoProductoService para los tipos disponibles
- Modal de formulario para crear/editar
- Tabla responsiva con información de ganancia

### TipoProductoListComponent
- Listar, crear, editar y eliminar tipos
- Modal de formulario simple
- Tabla de tipos con acciones

## 🎯 Rutas

| Ruta | Componente | Descripción |
|------|-----------|------------|
| `/` | - | Redirecciona a `/productos` |
| `/productos` | ProductoListComponent | Gestión de productos |
| `/tipos-productos` | TipoProductoListComponent | Gestión de tipos |

## 🧪 Compilación para Producción

```bash
npm run build
# o
ng build
```

El proyecto compilado se encontrará en `dist/` listo para ser deplorado.

## 🐛 Resolución de Problemas

### Error: "Cannot find module 'soap'"
```bash
npm install soap --save
```

### Error de CORS
Asegúrate que el backend esté configurado con CORS habilitado:
```csharp
builder.Services.AddCors(options => {
    options.AddDefaultPolicy(builder => {
        builder.AllowAnyOrigin()
               .AllowAnyHeader()
               .AllowAnyMethod();
    });
});
```

### Backend no responde
Verifica que:
1. El backend esté ejecutándose en `http://localhost:5000`
2. Los servicios SOAP estén disponibles en `http://localhost:5000/ProductoService.svc?wsdl`
3. La base de datos PostgreSQL esté funcionando

## 📚 Recursos Adicionales

- [Documentación Angular](https://angular.dev)
- [npm soap package](https://www.npmjs.com/package/soap)
- [CoreWCF Documentation](https://github.com/CoreWCF/CoreWCF)

## 📜 Licencia

[Especificar licencia del proyecto]

## 👨‍💻 Autor

Generado automáticamente para consumo de servicios SOA

---

**Última actualización**: 8 de enero de 2026
**Versión**: 1.0
**Estado**: Desarrollo
