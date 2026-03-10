import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('roles')
export class Rol {
  @PrimaryGeneratedColumn('increment')
  id_rol: number;

  @Column('text', { unique: true })
  nombre_rol: string;

  @CreateDateColumn({ type: 'timestamptz' })
  creando_en: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  actualizado_en: Date;
}
