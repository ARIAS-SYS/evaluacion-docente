import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { RolesModule } from 'src/roles/roles.module';
import { AutenticacionModule } from 'src/autenticacion/autenticacion.module';

@Module({
  controllers: [UsuariosController],
  providers: [UsuariosService],
  imports: [
    TypeOrmModule.forFeature([Usuario]),
    AutenticacionModule,
    RolesModule,
  ],
  exports: [TypeOrmModule, UsuariosService],
})
export class UsuariosModule {}
