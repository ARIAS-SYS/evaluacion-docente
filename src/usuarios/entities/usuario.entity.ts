import { Rol } from 'src/roles/entities/role.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('increment')
  id_usuario: number;

  @Column('text', {
    unique: true,
  })
  correo: string;

  @Column('text')
  password_hash: string;

  @Column('text')
  nombres: string;

  @Column('text', {
    nullable: true,
  })
  apellido_paterno: null | string;

  @Column('text')
  apellido_materno: string;

  @Column('text')
  tipo_documento: string;

  @Column('text')
  num_documento: string;

  @Column('text')
  celular: string;

  @Column('text', {
    default: 'Activo',
  })
  estado: 'Activo' | 'Inactivo';

  @ManyToOne(() => Rol)
  @JoinColumn({ name: 'id_rol' })
  rol: Rol;

  // AUDITORIA

  @Column('bool', {
    default: false,
  })
  esta_eliminado: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  creando_en: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  actualizado_en: Date;
}
