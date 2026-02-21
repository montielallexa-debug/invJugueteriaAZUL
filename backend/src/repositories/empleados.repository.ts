import { query } from '../config/database';
import {
  CrearEmpleadoRequest,
  EditarEmpleadoRequest,
  EmpleadoResponse,
  EstadisticasEmpleado,
  ListarEmpleadosQuery
} from '../types/empleado.types';

export class EmpleadosRepository {

  // Listar empleados con filtros
  async listar(filtros: ListarEmpleadosQuery): Promise<EmpleadoResponse[]> {
    let sql = `
      SELECT u.id, u.username, u.nombre, u.apellido, u.edad, 
             u.telefono, u.domicilio, r.nombre_rol, u.activo, u.fecha_creacion
      FROM usuarios u
      INNER JOIN roles r ON u.id_rol = r.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (filtros.rol) {
      sql += ` AND r.nombre_rol = ?`;
      params.push(filtros.rol);
    }

    if (filtros.activo !== undefined) {
      sql += ` AND u.activo = ?`;
      params.push(filtros.activo ? 1 : 0);
    }

    if (filtros.search) {
      sql += ` AND (u.nombre LIKE ? OR u.apellido LIKE ? OR u.username LIKE ?)`;
      const searchParam = `%${filtros.search}%`;
      params.push(searchParam, searchParam, searchParam);
    }

    sql += ` ORDER BY u.fecha_creacion DESC`;

    return await query(sql, params);
  }

  // Buscar empleado por ID
  async buscarPorId(id: number): Promise<EmpleadoResponse | null> {
    const resultado = await query(
      `SELECT u.id, u.username, u.nombre, u.apellido, u.edad, 
              u.telefono, u.domicilio, r.nombre_rol, u.activo, u.fecha_creacion
       FROM usuarios u
       INNER JOIN roles r ON u.id_rol = r.id
       WHERE u.id = ?`,
      [id]
    );

    if (resultado.length === 0) return null;
    return resultado[0];
  }

  // Verificar si username ya existe
  async existeUsername(username: string): Promise<boolean> {
    const resultado = await query(
      `SELECT COUNT(*) as total FROM usuarios WHERE username = ?`,
      [username]
    );
    return resultado[0].total > 0;
  }

  // Verificar si teléfono ya existe
  async existeTelefono(telefono: string, excluirId?: number): Promise<boolean> {
    let sql = `SELECT COUNT(*) as total FROM usuarios WHERE telefono = ?`;
    const params: any[] = [telefono];

    if (excluirId) {
      sql += ` AND id != ?`;
      params.push(excluirId);
    }

    const resultado = await query(sql, params);
    return resultado[0].total > 0;
  }

  // Crear empleado
  async crear(
    datos: CrearEmpleadoRequest,
    username: string,
    contrasenaHash: string
  ): Promise<number> {
    const resultado = await query(
      `INSERT INTO usuarios 
       (id_rol, username, contrasena, nombre, apellido, edad, telefono, domicilio, 
        requiere_cambio_contrasena, activo)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 1)`,
      [
        datos.id_rol,
        username,
        contrasenaHash,
        datos.nombre,
        datos.apellido,
        datos.edad || null,
        datos.telefono || null,
        datos.domicilio || null
      ]
    );

    return resultado.insertId;
  }

  // Editar empleado
  async editar(id: number, datos: EditarEmpleadoRequest): Promise<void> {
    const campos: string[] = [];
    const valores: any[] = [];

    if (datos.nombre !== undefined) {
      campos.push('nombre = ?');
      valores.push(datos.nombre);
    }
    if (datos.apellido !== undefined) {
      campos.push('apellido = ?');
      valores.push(datos.apellido);
    }
    if (datos.edad !== undefined) {
      campos.push('edad = ?');
      valores.push(datos.edad);
    }
    if (datos.telefono !== undefined) {
      campos.push('telefono = ?');
      valores.push(datos.telefono);
    }
    if (datos.domicilio !== undefined) {
      campos.push('domicilio = ?');
      valores.push(datos.domicilio);
    }
    if (datos.activo !== undefined) {
      campos.push('activo = ?');
      valores.push(datos.activo ? 1 : 0);
    }

    if (campos.length === 0) return;

    valores.push(id);
    const sql = `UPDATE usuarios SET ${campos.join(', ')} WHERE id = ?`;

    await query(sql, valores);
  }

  // Resetear contraseña
  async resetearContrasena(id: number, nuevaContrasenaHash: string): Promise<void> {
    await query(
      `UPDATE usuarios 
       SET contrasena = ?, requiere_cambio_contrasena = 1
       WHERE id = ?`,
      [nuevaContrasenaHash, id]
    );
  }

  // Obtener estadísticas de empleado
  async obtenerEstadisticas(id: number): Promise<EstadisticasEmpleado> {
    const resultado = await query(
      `SELECT 
         COUNT(*) as ventas_hoy,
         COALESCE(SUM(total), 0) as total_vendido,
         MAX(fecha_creacion) as ultima_venta
       FROM ventas
       WHERE id_empleado = ? 
         AND DATE(fecha) = CURDATE()
         AND cancelada = 0`,
      [id]
    );

    return {
      ventas_hoy: resultado[0].ventas_hoy,
      total_vendido: parseFloat(resultado[0].total_vendido),
      ultima_venta: resultado[0].ultima_venta
    };
  }

  // Contar empleados
  async contar(filtros: ListarEmpleadosQuery): Promise<number> {
    let sql = `SELECT COUNT(*) as total FROM usuarios u INNER JOIN roles r ON u.id_rol = r.id WHERE 1=1`;
    const params: any[] = [];

    if (filtros.rol) {
      sql += ` AND r.nombre_rol = ?`;
      params.push(filtros.rol);
    }

    if (filtros.activo !== undefined) {
      sql += ` AND u.activo = ?`;
      params.push(filtros.activo ? 1 : 0);
    }

    const resultado = await query(sql, params);
    return resultado[0].total;
  }
}

export default new EmpleadosRepository();