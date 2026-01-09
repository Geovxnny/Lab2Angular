import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoProductoService } from '../../services/tipo-producto.service';
import { TipoProducto } from '../../models/tipo-producto.model';

@Component({
  selector: 'app-tipo-producto-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tipo-producto-list.component.html',
  styleUrls: ['./tipo-producto-list.component.css']
})
export class TipoProductoListComponent implements OnInit {
  // Estado de la interfaz
  tiposProducto: TipoProducto[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  editingId: number | null = null;

  // Modelo para el formulario
  nuevoTipo: TipoProducto = {
    id: 0,
    tipo: ''
  };

  constructor(private tipoProductoService: TipoProductoService) { }

  ngOnInit(): void {
    this.cargarTipos();
  }

  // Cargar la lista desde el servicio SOAP
  async cargarTipos() {
    this.loading = true;
    this.error = null;
    try {
      this.tiposProducto = await this.tipoProductoService.listarTipos();
    } catch (err) {
      this.error = 'Error al cargar los tipos de productos';
      console.error(err);
    } finally {
      this.loading = false;
    }
  }

  // Control del formulario
  abrirFormulario(tipo?: TipoProducto) {
    if (tipo) {
      this.nuevoTipo = { ...tipo };
      this.editingId = tipo.id;
    } else {
      this.nuevoTipo = { id: 0, tipo: '' };
      this.editingId = null;
    }
    this.showForm = true;
  }

  cerrarFormulario() {
    this.showForm = false;
    this.nuevoTipo = { id: 0, tipo: '' };
    this.editingId = null;
  }

  // Lógica para Guardar (Insertar o Actualizar)
  async guardar() {
    if (!this.nuevoTipo.tipo.trim()) {
      this.error = 'El nombre del tipo es requerido';
      return;
    }

    this.loading = true;
    this.error = null;

    try {
      let exito = false;
      if (this.editingId) {
        // Llamada al método que pedía tu error TS2339
        exito = await this.tipoProductoService.actualizarTipo(this.nuevoTipo);
      } else {
        // Llamada al método que pedía tu error TS2339
        exito = await this.tipoProductoService.insertarTipo(this.nuevoTipo);
      }

      if (exito) {
        await this.cargarTipos();
        this.cerrarFormulario();
      } else {
        this.error = 'El servidor no pudo procesar la solicitud';
      }
    } catch (err) {
      this.error = 'Error de conexión con el servidor SOAP';
      console.error(err);
    } finally {
      this.loading = false;
    }
  }

  // Lógica para Eliminar
  async eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar este tipo? Esto podría afectar a los productos asociados.')) {
      this.loading = true;
      try {
        const exito = await this.tipoProductoService.eliminarTipo(id);
        if (exito) {
          await this.cargarTipos();
        }
      } catch (err) {
        this.error = 'Error al intentar eliminar';
        console.error(err);
      } finally {
        this.loading = false;
      }
    }
  }
}
