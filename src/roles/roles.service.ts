import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Rol } from './entities/role.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RolesService {
  private readonly logger = new Logger('RolesService');

  constructor(
    @InjectRepository(Rol)
    private readonly rolRepositorio: Repository<Rol>,
  ) {}

  async create(createRoleDto: CreateRoleDto) {
    try {
      const rol = this.rolRepositorio.create({
        nombre_rol: createRoleDto.nombre_rol,
      });

      const rolGuardado = await this.rolRepositorio.save(rol);

      return rolGuardado;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll() {
    const roles = await this.rolRepositorio.find();
    return roles;
  }

  async findOne(id: number) {
    const rol = await this.rolRepositorio.findOne({ where: { id_rol: id } });

    if (!rol) {
      throw new NotFoundException(`El rol con id ${id} no existe`);
    }
    return rol;
  }

  async update(id: number, updateRoleDto: UpdateRoleDto) {
    const rol = await this.findOne(id);

    if (updateRoleDto.nombre_rol) {
      rol.nombre_rol = updateRoleDto.nombre_rol;
    }

    try {
      const newRol = await this.rolRepositorio.save(rol);
      return newRol;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: number) {
    const rol = await this.findOne(id);
    await this.rolRepositorio.remove(rol);
    return { mensaje: 'Rol eliminado correctamente' };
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
