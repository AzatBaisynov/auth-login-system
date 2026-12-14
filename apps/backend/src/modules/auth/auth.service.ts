import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { LoginDto } from './dto/login.dto.js';
import * as argon2 from 'argon2';
import { IJWTPayload } from './auth.types.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(body: LoginDto) {
    const user = await this.users.findByLogin(body.login);

    if (!user) {
      throw new UnauthorizedException('Неверный пароль или логин');
    }

    console.log('User:', user);
    console.log('PasswordHash:', user.passwordHash);
    console.log('Body password:', body.password);

    const passwordValid = await argon2.verify(user.passwordHash, body.password);

    if (!passwordValid) {
      throw new UnauthorizedException('Неверный пароль или логин');
    }

    const payload: IJWTPayload = {
      sub: user.id,
      login: user.login,
      role: user.role,
      displayName: user.displayName,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken: accessToken,
      user: {
        id: user.id,
        login: user.login,
        role: user.role,
        displayName: user.displayName,
      },
    };
  }
}
