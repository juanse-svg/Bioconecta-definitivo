import { DataSource } from 'typeorm';
import { Usuario } from '../usuarios/usuarios.entity';
import { Log } from '../logs/log.entity';
import { Proyecto } from '../proyectos/proyectos.entity';
import { Tarea } from '../tareas/tarea.entity';
import { Reserva } from '../reservas/reserva.entity';
import { Servicio } from '../servicios/servicio.entity';
import { Rol } from '../roles/rol.entity';
import { Hito } from '../Hitos/hitos.entity';
import { Documento } from '../Documentos/documento.entity';

const dataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'biotec',            // Usuario principal
  password: 'oki31xdc!#biotec',  // Contraseña
  database: 'mydb',
  entities: [
    Usuario,
    Log,
    Proyecto,
    Tarea,
    Reserva,
    Servicio,
    Rol,
    Hito,
    Documento
  ],
  synchronize: true,
});

export default dataSource;
