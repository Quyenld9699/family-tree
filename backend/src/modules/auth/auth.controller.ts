import { Controller, Post, Body, UseGuards, Get, Delete, Param, Req } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRoles } from '../../constants/index.js';
import type { Request as ExpressRequest } from 'express';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('login')
    async login(@Body() loginDto: LoginDto, @Req() request: ExpressRequest) {
        return this.authService.login(loginDto, request.ip || request.socket.remoteAddress || 'unknown');
    }

    @Post('login-guest')
    async loginGuest(@Body('code') code: string, @Req() request: ExpressRequest) {
        return this.authService.loginGuest(code, request.ip || request.socket.remoteAddress || 'unknown');
    }

    @Post('refresh')
    async refresh(@Body('refresh_token') refreshToken: string) {
        return this.authService.refreshSession(refreshToken);
    }

    @Post('logout')
    async logout(@Body('refresh_token') refreshToken?: string) {
        return this.authService.logoutSession(refreshToken);
    }

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRoles.ADMIN)
    @Post('guest-code')
    async generateGuestCode(@Body() body: { duration: number; note: string; role?: string }) {
        return this.authService.generateGuestCode(body.duration, body.note, body.role);
    }

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRoles.ADMIN)
    @Get('guest-code')
    async listGuestCodes() {
        return this.authService.listGuestCodes();
    }

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRoles.ADMIN)
    @Delete('guest-code/:id')
    async revokeGuestCode(@Param('id') id: string) {
        return this.authService.revokeGuestCode(id);
    }

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRoles.ADMIN)
    @Delete('guest-code/:id/permanent')
    async deleteRevokedGuestCode(@Param('id') id: string) {
        return this.authService.deleteRevokedGuestCode(id);
    }
}
