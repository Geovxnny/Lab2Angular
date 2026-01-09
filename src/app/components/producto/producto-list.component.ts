import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { TipoProductoService } from '../../services/tipo-producto.service';
import { Producto } from '../../models/producto.model';
import { TipoProducto } from '../../models/tipo-producto.model';

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto-list.component.html',
  styleUrls: ['./producto-list.component.css']
})
export class ProductoListComponent implements OnInit {
  productos: Producto[] = [];
  tiposProducto: TipoProducto[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  editingId: number | null = null;

  nuevoProducto: Producto = {
    id: 0,
    idTipo: 0,
    descripcion: '',
    valor: 0,
    costo: 0
  };

  constructor(
    private productoService: ProductoService,
    private tipoProductoService: TipoProductoService
  ) { }

  ngOnInit(): void {
    this.cargarDatos();
  }

  async cargarDatos() {
    this.loading = true;
    this.error = null;
    try {
      const [productos, tipos] = await Promise.all([
        this.productoService.listarProductos(),
        this.tipoProductoService.listarTipos()
      ]);
      this.productos = productos;
      this.tiposProducto = tipos;
    } catch (err) {
      this.error = 'Error al cargar los datos';
      console.error(err);
    } finally {
      this.loading = false;
    }
  }

  abrirFormulario(producto?: Producto) {
    if (producto) {
      this.nuevoProducto = { ...producto };
      this.editingId = producto.id;
    } else {
      this.nuevoProducto = {
        id: 0,
        idTipo: 0,
        descripcion: '',
        valor: 0,
        costo: 0
      };
      this.editingId = null;
    }
    this.showForm = true;
  }

  cerrarFormulario() {
    this.showForm = false;
    this.nuevoProducto = {
      id: 0,
      idTipo: 0,
      descripcion: '',
      valor: 0,
      costo: 0
    };
    this.editingId = null;
  }


async guardar() {
    const descripcion = (this.nuevoProducto.descripcion ?? '').toString();
    if (!descripcion.trim()) {
      this.error = 'La descripción es requerida';
      return;
    }
    if (this.nuevoProducto.idTipo === 0) {
      this.error = 'Debes seleccionar un tipo de producto';
      return;
    }
    if (this.nuevoProducto.valor <= 0) {
      this.error = 'El valor debe ser mayor a 0';
      return;
    }
    if (this.nuevoProducto.costo < 0) {
      this.error = 'El costo no puede ser negativo';
      return;
    }

    this.loading = true;
    this.error = null;

    try {
      if (this.editingId) {
        // ensure descripcion is a string when sending to the service
        this.nuevoProducto.descripcion = descripcion;
        await this.productoService.actualizarProducto(this.nuevoProducto);
      } else {
        this.nuevoProducto.descripcion = descripcion;
        await this.productoService.insertarProducto(this.nuevoProducto);
      }
      this.cargarDatos();
      this.cerrarFormulario();
    } catch (err) {
      this.error = `Error al ${this.editingId ? 'actualizar' : 'guardar'} el producto`;
      console.error(err);
    } finally {
      this.loading = false;
    }
  }

  async eliminar(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      this.loading = true;
      this.error = null;
      try {
        await this.productoService.eliminarProducto(id);
        this.cargarDatos();
      } catch (err) {
        this.error = 'Error al eliminar el producto';
        console.error(err);
      } finally {
        this.loading = false;
      }
    }
  }

  obtenerNombreTipo(idTipo: number): string {
    const tipo = this.tiposProducto.find(t => t.id === idTipo);
    return tipo ? tipo.tipo : 'Desconocido';
  }

  calcularGanancia(valor: number, costo: number): number {
    return valor - costo;
  }
}
