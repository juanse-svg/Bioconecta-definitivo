"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const usuarios_entity_1 = require("../usuarios/usuarios.entity");
const log_entity_1 = require("../logs/log.entity");
const proyectos_entity_1 = require("../proyectos/proyectos.entity");
const tarea_entity_1 = require("../tareas/tarea.entity");
const reserva_entity_1 = require("../reservas/reserva.entity");
const servicio_entity_1 = require("../servicios/servicio.entity");
const rol_entity_1 = require("../roles/rol.entity");
const hitos_entity_1 = require("../Hitos/hitos.entity");
const documento_entity_1 = require("../Documentos/documento.entity");
const dataSource = new typeorm_1.DataSource({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'biotec',
    password: 'oki31xdc!#biotec',
    database: 'mydb',
    entities: [
        usuarios_entity_1.Usuario,
        log_entity_1.Log,
        proyectos_entity_1.Proyecto,
        tarea_entity_1.Tarea,
        reserva_entity_1.Reserva,
        servicio_entity_1.Servicio,
        rol_entity_1.Rol,
        hitos_entity_1.Hito,
        documento_entity_1.Documento
    ],
    synchronize: true,
});
exports.default = dataSource;
//# sourceMappingURL=data-source.js.map