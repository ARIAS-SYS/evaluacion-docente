import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AutenticacionService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepositorio: Repository<Usuario>,

    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const { correo, password } = loginDto;

    const usuario = await this.usuarioRepositorio.findOne({
      where: { correo: correo, esta_eliminado: false },
      select: {
        correo: true,
        password_hash: true,
        id_usuario: true,
        estado: true,
      },
    });

    if (!usuario) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    if (usuario.estado === 'Inactivo') {
      throw new UnauthorizedException('Usuario inactivo');
    }

    if (!bcrypt.compareSync(password, usuario.password_hash)) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    return {
      mesaje: 'Login exitoso',
      token: this.getJwtToken({ id_usuario: usuario.id_usuario }),
    };
  }

  async checkAuthStatus(user: Usuario) {
    return {
      ...user,
      token: this.getJwtToken({ id_usuario: user.id_usuario }),
    };
  }

  private getJwtToken(payload: JwtPayload) {
    const token = this.jwtService.sign(payload);

    return token;
  }
}
