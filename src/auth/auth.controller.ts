import { Body, Controller, Get, Post } from '@nestjs/common';
import { RegisterDto } from './dtos/register.dto';
import { AuthService } from './auth.service';
import { LoginDto } from './dtos/login.dto';
import { RefreshTokenDto } from './dtos/refresh-token.dto';
import { Request } from '@nestjs/common';
import { AuthResponseDto } from './dtos/auth-response.dto';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Public } from './decorators/public.decorator';
import { type RequestWithCurrentUser } from './types/request-with-current-user.type';
@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Public()
  @Post('register')
  @ApiResponse({ status: 201, type: AuthResponseDto })
  register(@Body() body: RegisterDto): Promise<AuthResponseDto> {
    return this.authService.register(body);
  }
  @Public()
  @Post('login')
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }

  @Public()
  @Post('refreshToken')
  refreshToken(@Body() body: RefreshTokenDto) {
    return this.authService.generateRefreshToken(body);
  }
  @Get('me')
  getme(@Request() request:RequestWithCurrentUser){
      return request.currentUser;
  }
}
