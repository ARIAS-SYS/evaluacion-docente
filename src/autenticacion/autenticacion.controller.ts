import { Controller, Post, Body, Get } from '@nestjs/common';
import { AutenticacionService } from './autenticacion.service';
import { LoginDto } from './dto/login.dto';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Auth, GetUser } from './decorators';

@Controller('autenticacion')
export class AutenticacionController {
  constructor(private readonly autenticacionService: AutenticacionService) {}

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.autenticacionService.login(loginDto);
  }

  @Get('check-status')
  @Auth()
  checkAuthStatus(@GetUser() usuario: Usuario) {
    return this.autenticacionService.checkAuthStatus(usuario);
  }
}
