import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Request } from 'express';
import { UnauthorizedException } from '../../common/errors-handling/custom-exceptions/unauthorized.exception';
import { UserResponseDto } from '../../users/dtos/user-response.dto';
import { SystemAdminResponse } from '../../system-admins/dtos/system-admin-response';
import { UsersService } from '../../users/users.service';
import { SystemAdminService } from '../../system-admins/system-admin.service';
import { JwtService } from '@nestjs/jwt';
import { IPrincipal } from '../interfaces/principal.interface';
import { ROLES } from '../../common/constants/roles.constant';
import { Reflector } from '@nestjs/core';
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UsersService,
    private readonly systemAdminService: SystemAdminService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {

    const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }
    const request: Request & {
      currentUser?: IPrincipal;
    } = context.switchToHttp().getRequest();

    const token = request.headers.authorization?.split(' ')[1];
    if (!token) {
      throw new UnauthorizedException('No token provided');
    }

    try {
      const payload = this.jwtService.verify(token);
      const currentUser = await this.buildCurrentUser(payload);
      if (!currentUser) {
        throw new UnauthorizedException('Invalid token');
      }
      request.currentUser = currentUser;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }

  private async buildCurrentUser(
    payload: { role: ROLES; userId: string },
  ): Promise<IPrincipal | null> {
    let currentUser: UserResponseDto | SystemAdminResponse | null;
    if (payload.role === ROLES.USER) {
      currentUser = await this.userService.findOne({ _id: payload.userId });
    } else {
      currentUser = await this.systemAdminService.findOne({
        _id: payload.userId,
      });
    }

    if (!currentUser) {
      return null;
    }

    return {
      user: {
        _id: currentUser._id.toString(),
        name: currentUser.name,
        email: currentUser.email,
      },
      role: payload.role,
    };
  }
}