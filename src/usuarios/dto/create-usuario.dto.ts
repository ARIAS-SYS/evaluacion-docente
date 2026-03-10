import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  @IsEmail()
  correo: string;

  @IsString()
  @MinLength(6)
  @MaxLength(20)
  @Matches(/(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message:
      'La contraseña debe contener al menos una letra mayúscula, una letra minúscula y un número o carácter especial',
  })
  password: string;

  @IsString()
  @MinLength(1)
  nombres: string;

  @IsString()
  @MinLength(1)
  @IsOptional()
  apellido_paterno: null | string;

  @IsString()
  @MinLength(1)
  apellido_materno: string;

  @IsString()
  @MinLength(1)
  tipo_documento: string;

  @IsString()
  @MinLength(1)
  num_documento: string;

  @IsString()
  @MinLength(1)
  celular: string;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  id_rol: number;
}
