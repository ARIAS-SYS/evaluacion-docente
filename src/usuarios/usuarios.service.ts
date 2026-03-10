import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt';
import { RolesService } from 'src/roles/roles.service';

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger('UsuariosService');

  constructor(
    private readonly rolesService: RolesService,

    @InjectRepository(Usuario)
    private readonly usuarioRepositorio: Repository<Usuario>,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    try {
      const { id_rol, password, ...userData } = createUsuarioDto;
      const user = this.usuarioRepositorio.create({
        ...userData,
        password_hash: bcrypt.hashSync(password, 10),
      });

      if (id_rol) {
        user.rol = await this.rolesService.findOne(id_rol);
      }

      await this.usuarioRepositorio.save(user);
      return { message: 'Usuario creado exitosamente' };
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll() {
    const users = await this.usuarioRepositorio.find({
      where: { esta_eliminado: false },
      relations: ['rol'],
      select: {
        id_usuario: true,
        nombres: true,
        apellido_paterno: true,
        apellido_materno: true,
        correo: true,
        celular: true,
        estado: true,
        num_documento: true,
        tipo_documento: true,
        rol: {
          id_rol: true,
          nombre_rol: true,
        },
      },
    });

    return {
      data: users,
    };
  }

  async findOne(id: number) {
    const user = await this.usuarioRepositorio.findOne({
      where: { id_usuario: id, esta_eliminado: false },
      relations: ['rol'],
      select: {
        id_usuario: true,
        nombres: true,
        apellido_paterno: true,
        apellido_materno: true,
        correo: true,
        celular: true,
        estado: true,
        num_documento: true,
        tipo_documento: true,
        rol: {
          id_rol: true,
          nombre_rol: true,
        },
      },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    return user;
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    const user = await this.findOne(id);

    const { id_rol, password, ...rest } = updateUsuarioDto;

    if (id_rol) {
      user.rol = await this.rolesService.findOne(id_rol);
    }

    if (password) {
      user.password_hash = bcrypt.hashSync(password, 10);
    }

    Object.assign(user, rest);

    await this.usuarioRepositorio.save(user);

    return user;
  }

  async remove(id: number) {
    const user = await this.findOne(id);

    user.esta_eliminado = true;
    await this.usuarioRepositorio.save(user);

    return {
      message: 'Usuario eliminado',
    };
  }

  private handleDBExceptions(error: any) {
    if (error.code === '23505') {
      throw new BadRequestException(error.detail);
    }
    this.logger.error(error);
    throw new InternalServerErrorException(
      'Error inesperado, revisar logs del servidor',
    );
  }
}
