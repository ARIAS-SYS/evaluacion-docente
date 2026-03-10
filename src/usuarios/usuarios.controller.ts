import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Auth, GetUser } from 'src/autenticacion/decorators';
import { Usuario } from './entities/usuario.entity';
import { ValidRoles } from 'src/autenticacion/interfaces/valid-roles';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  @Auth(ValidRoles.admin)
  create(@Body() createUsuarioDto: CreateUsuarioDto, @GetUser() user: Usuario) {
    return this.usuariosService.create(createUsuarioDto);
  }

  @Get()
  @Auth(ValidRoles.admin)
  findAll() {
    return this.usuariosService.findAll();
  }

  @Get(':id')
  @Auth(ValidRoles.admin)
  findOne(@Param('id') id: string) {
    return this.usuariosService.findOne(+id);
  }

  @Patch(':id')
  @Auth(ValidRoles.admin)
  update(@Param('id') id: string, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    return this.usuariosService.update(+id, updateUsuarioDto);
  }

  @Delete(':id')
  @Auth(ValidRoles.admin)
  remove(@Param('id') id: string) {
    return this.usuariosService.remove(+id);
  }
}
