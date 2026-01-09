# 🚀 Guía Rápida de Inicio - Cliente Angular Productos SOA

## Requisitos

- ✅ Node.js 18+ (verificar con `node --version`)
- ✅ npm o yarn
- ✅ Backend SOAP ejecutándose en `http://localhost:5000`
- ✅ PostgreSQL configurado en el backend

## Instalación Rápida (Ya Completada)

El proyecto ya tiene las dependencias instaladas. Si necesitas reinstalar:

```bash
npm install
```

## Ejecución

### Opción 1: Usando npm
```bash
npm start
```

### Opción 2: Usando Angular CLI
```bash
ng serve
```

### Opción 3: Con recarga automática en cambios
```bash
ng serve --open
```

El navegador se abrirá automáticamente en `http://localhost:4200`

## Verificar la Instalación

1. **Abrir navegador**: [http://localhost:4200](http://localhost:4200)
2. **Esperado**: 
   - Navbar con opciones "Productos" y "Tipos de Productos"
   - Página de Productos con tabla vacía (si no hay datos en la BD)
3. **Si hay error**: Ver sección "Solución de Problemas"

## Estructura de Carpetas

```
Productos/
├── src/
│   ├── app/
│   │   ├── models/              # Interfaces TypeScript
│   │   ├── services/            # Servicios SOAP
│   │   ├── components/          # Componentes Angular
│   │   │   ├── producto/
│   │   │   └── tipo-producto/
│   │   ├── config/              # Configuración
│   │   ├── app.ts              # Componente raíz
│   │   ├── app.routes.ts        # Rutas
│   │   └── app.config.ts        # Providers
│   ├── main.ts
│   ├── styles.css
│   └── index.html
├── package.json
├── angular.json
├── tsconfig.json
└── CLIENT_README.md             # Documentación completa
```

## Archivos Importantes

### Configuración
- **`src/app/config/app.config.ts`** - URLs y configuraciones globales
- **`src/app/app.config.ts`** - Providers de la aplicación
- **`src/app/app.routes.ts`** - Rutas de la aplicación

### Servicios
- **`src/app/services/soap-client.service.ts`** - Wrapper para SOAP
- **`src/app/services/producto.service.ts`** - Operaciones de productos
- **`src/app/services/tipo-producto.service.ts`** - Operaciones de tipos

### Modelos
- **`src/app/models/producto.model.ts`** - Interfaz Producto
- **`src/app/models/tipo-producto.model.ts`** - Interfaz TipoProducto
- **`src/app/models/cliente.model.ts`** - Interfaz Cliente

## Primeros Pasos en la Aplicación

### 1. Ver Tipos de Productos
```
Haz clic en "Tipos de Productos" en el navbar
→ Verás una tabla vacía si no hay datos
```

### 2. Crear un Tipo
```
Haz clic en "Agregar Nuevo Tipo"
→ Ingresa un nombre (ej: "Electrónico")
→ Haz clic en "Guardar"
```

### 3. Ver Productos
```
Haz clic en "Productos" en el navbar
→ La tabla estará vacía inicialmente
```

### 4. Crear un Producto
```
Haz clic en "Agregar Nuevo Producto"
→ Selecciona el tipo que creaste
→ Ingresa descripción, valor y costo
→ Haz clic en "Guardar"
```

## Cambiar URL del Backend

Si el backend está en otro puerto o máquina:

**Edita: `src/app/services/producto.service.ts`**
```typescript
// Cambiar esta línea:
private wsdlUrl = 'http://localhost:5000/ProductoService.svc?wsdl';
// a:
private wsdlUrl = 'http://192.168.1.100:5000/ProductoService.svc?wsdl';
```

**Edita: `src/app/services/tipo-producto.service.ts`**
Hace lo mismo para TipoProductoService

O usa el archivo de configuración centralizado:
**`src/app/config/app.config.ts`**

## Solución de Problemas

### ❌ "Cannot GET /"
- El servidor Angular no está corriendo
- Ejecuta `npm start` en la carpeta del proyecto

### ❌ Error de conexión al backend
- Verifica que el backend esté en `http://localhost:5000`
- Abre en el navegador: `http://localhost:5000/ProductoService.svc?wsdl`
- Si devuelve XML = backend OK
- Si dice "connection refused" = backend no está ejecutándose

### ❌ Tabla vacía al crear productos
- Verifica que la BD PostgreSQL esté funcionando
- Revisa los logs del backend para errores
- Asegúrate de haber creado el tipo de producto primero

### ❌ Error de CORS
- El backend debe tener CORS habilitado
- En .NET:
  ```csharp
  builder.Services.AddCors(options => {
      options.AddDefaultPolicy(builder => {
          builder.AllowAnyOrigin()
                 .AllowAnyHeader()
                 .AllowAnyMethod();
      });
  });
  ```

### ❌ Error: "soap is not defined"
- Ejecuta: `npm install soap --save`
- Reinicia el servidor: `npm start`

## Compilar para Producción

```bash
npm run build
```

El proyecto compilado estará en `dist/productos/`

## Comandos Útiles

```bash
# Iniciar servidor de desarrollo
npm start

# Compilar producción
npm run build

# Ejecutar tests
npm test

# Build en watch mode
npm run watch
```

## Documentación Completa

Para más detalles, lee [CLIENT_README.md](./CLIENT_README.md)

## Soporte

Si encuentras problemas:
1. Revisa [CLIENT_README.md](./CLIENT_README.md)
2. Verifica que el backend esté ejecutándose
3. Comprueba que PostgreSQL esté accesible
4. Revisa la consola del navegador (F12) para errores

---

**¡Listo!** Tu cliente Angular ya está configurado para consumir los servicios SOAP. 🎉
