import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class LoginDto {
  @IsString({ message: 'Строка логина должна быть строкой' })
  @MinLength(6, { message: 'Строка логина не может быть меньше 6 символов' })
  @MaxLength(80, { message: 'Строка логина не может быть больше 80 символов' })
  @IsNotEmpty({ message: 'Строка логина не может быть пустым' })
  login: string;

  @IsString({ message: 'Строка пароля должна быть строкой' })
  @MinLength(6, { message: 'Строка пароля не может быть меньше 6 символов' })
  @MaxLength(255, {
    message: 'Строка пароля не может быть больше 255 символов',
  })
  @IsNotEmpty({ message: 'Строка пароля не может быть пустым' })
  password: string;
}
