import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Repository } from 'typeorm';
import { JwtPayload } from '../interfaces/jwt-payload.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepositorio: Repository<Usuario>,
    configService: ConfigService,
  ) {
    super({
      secretOrKey: configService.get('JWT_SECRET') || 'default_secret',
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }

  async validate(payload: JwtPayload): Promise<Usuario> {
    const { id_usuario } = payload;

    const usuario = await this.usuarioRepositorio.findOne({
      where: { id_usuario, esta_eliminado: false },
      relations: ['rol'],
    });

    if (!usuario) {
      throw new UnauthorizedException('Token no válido');
    }

    if (usuario.estado === 'Inactivo') {
      throw new UnauthorizedException(
        'Usuario inactivo, contáctese con el administrador',
      );
    }

    return usuario;
  }
}
