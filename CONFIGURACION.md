# Configuración del Cliente SOAP Angular

## 📝 Variables de Configuración Importantes

Este archivo documenta todas las variables que puedes cambiar fácilmente.

### 1. URL del Backend SOAP

**Archivo**: `src/app/services/producto.service.ts`  
**Línea**: 10  
**Cambiar**:
```typescript
// Actual:
private wsdlUrl = 'http://localhost:5000/ProductoService.svc?wsdl';

// A (por ejemplo, IP de otra máquina):
private wsdlUrl = 'http://192.168.1.100:5000/ProductoService.svc?wsdl';

// O para producción:
private wsdlUrl = 'https://api.ejemplo.com/ProductoService.svc?wsdl';
```

**Archivo**: `src/app/services/tipo-producto.service.ts`  
**Línea**: 10  
**Cambiar**: (similar al anterior pero para TipoProductoService)

### 2. Configuración Centralizada (RECOMENDADO)

**Archivo**: `src/app/config/app.config.ts`

Aquí puedes cambiar todas las URLs en un solo lugar:

```typescript
export const AppConfig = {
  // URL Base del Backend SOAP
  soapBaseUrl: 'http://localhost:5000',  // ← CAMBIAR AQUÍ

  // URLs de los servicios SOAP
  services: {
    producto: {
      wsdl: 'http://localhost:5000/ProductoService.svc?wsdl',  // ← O AQUÍ
      name: 'IProductoService'
    },
    tipoProducto: {
      wsdl: 'http://localhost:5000/TipoProductoService.svc?wsdl',  // ← O AQUÍ
      name: 'ITipoProductoService'
    }
  },

  // ... más configuraciones
};
```

### 3. Tiempo de Espera (Timeout)

**Archivo**: `src/app/config/app.config.ts`  
**Línea**: 28-32

```typescript
soap: {
  timeout: 30000,  // 30 segundos - cambiar si es necesario
  retries: 3       // Número de reintentos
}
```

### 4. Título de la Aplicación

**Archivo**: `src/app/app.ts`  
**Línea**: 10

```typescript
export class App {
  protected readonly title = signal('Productos');  // Cambiar aquí
}
```

---

## 🔧 Cambios Comunes

### Cambiar Host/Puerto del Backend

**Escenario**: El backend está en otra máquina (`192.168.1.50:8080`)

**Opción 1: Rápida (editar servicios directamente)**
```bash
# Editar producto.service.ts
private wsdlUrl = 'http://192.168.1.50:8080/ProductoService.svc?wsdl';

# Editar tipo-producto.service.ts
private wsdlUrl = 'http://192.168.1.50:8080/TipoProductoService.svc?wsdl';
```

**Opción 2: Recomendada (editar configuración)**
```bash
# Editar app.config.ts
soapBaseUrl: 'http://192.168.1.50:8080'

# Luego actualizar las URLs
services: {
  producto: {
    wsdl: 'http://192.168.1.50:8080/ProductoService.svc?wsdl',
    name: 'IProductoService'
  },
  tipoProducto: {
    wsdl: 'http://192.168.1.50:8080/TipoProductoService.svc?wsdl',
    name: 'ITipoProductoService'
  }
}
```

### Usar HTTPS (Producción)

**Cambiar en servicios**:
```typescript
// De:
private wsdlUrl = 'http://localhost:5000/ProductoService.svc?wsdl';

// A:
private wsdlUrl = 'https://api.ejemplo.com:5000/ProductoService.svc?wsdl';
```

### Aumentar Timeout para Conexiones Lentas

**Archivo**: `src/app/config/app.config.ts`
```typescript
soap: {
  timeout: 60000,  // 60 segundos en lugar de 30
  retries: 5       // Más reintentos
}
```

---

## 🎨 Cambios de UI

### Cambiar Colores del Navbar

**Archivo**: `src/app/app.html`  
**Línea**: 14

```css
.navbar {
  background-color: #2c3e50;  /* Cambiar este color */
  color: white;
  /* ... */
}
```

Opciones de colores:
- `#2c3e50` - Gris oscuro (actual)
- `#1e3c72` - Azul oscuro
- `#2d3436` - Negro suave
- `#34495e` - Gris pizarra
- `#1a5490` - Azul corporativo

### Cambiar Estilos de Botones

**Archivos**:
- `src/app/components/producto/producto-list.component.css`
- `src/app/components/tipo-producto/tipo-producto-list.component.css`

**Ejemplo - Color de botón primario**:
```css
.btn-primary {
  background-color: #007bff;  /* Cambiar aquí */
  color: white;
}
```

---

## 🔐 Variables de Entorno (Avanzado)

Si necesitas diferentes configuraciones por entorno:

**Crear**: `src/app/config/environment.ts`
```typescript
export const environment = {
  production: false,
  soapBaseUrl: 'http://localhost:5000'
};
```

**Crear**: `src/app/config/environment.prod.ts`
```typescript
export const environment = {
  production: true,
  soapBaseUrl: 'https://api.ejemplo.com'
};
```

**Usar en servicios**:
```typescript
import { environment } from '../config/environment';

export class ProductoService {
  private wsdlUrl = environment.soapBaseUrl + '/ProductoService.svc?wsdl';
  // ...
}
```

---

## ✅ Checklist de Configuración

Antes de ir a producción:

- [ ] URL del backend verificada
- [ ] CORS habilitado en el backend
- [ ] Puerto 4200 no ocupado
- [ ] Base de datos PostgreSQL accesible
- [ ] Servicios SOAP respondiendo
- [ ] npm install ejecutado
- [ ] npm start funciona sin errores

---

## 🆘 Verificar Configuración

### Verificar que el backend responda

```bash
# Abrir en navegador:
http://localhost:5000/ProductoService.svc?wsdl

# Deberías ver un XML con la definición del servicio SOAP
# Si ves error, el backend no está ejecutándose
```

### Verificar compilación Angular

```bash
# En la carpeta del proyecto:
npm start

# Espera el mensaje:
# ✓ Compiled successfully
# ✓ Application bundle generated successfully
```

---

## 📊 Ejemplos de Configuración

### Para Desarrollo Local
```typescript
soapBaseUrl: 'http://localhost:5000'
```

### Para Red Local
```typescript
soapBaseUrl: 'http://192.168.1.50:5000'
```

### Para Producción
```typescript
soapBaseUrl: 'https://api.empresa.com'
```

### Con Puerto Diferente
```typescript
soapBaseUrl: 'http://localhost:8080'
```

---

## 🎯 Próximas Acciones

1. ✅ Verificar URL del backend
2. ✅ Ejecutar `npm start`
3. ✅ Abrir `http://localhost:4200`
4. ✅ Crear un tipo de producto
5. ✅ Crear un producto
6. ✅ Editar y eliminar para probar

---

**Última actualización**: 8 de enero de 2026
