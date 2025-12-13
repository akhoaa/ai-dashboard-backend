import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { AdminUserDocument } from 'src/database/admin-user.schema';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(username: string, pass: string): Promise<any> {
        const user = await this.usersService.findOneByUsername(username);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const isPasswordMatching = await bcrypt.compare(pass, user.password);
        if (user && isPasswordMatching) {
            const { password, ...result } = user.toObject();
            return result;
        }
        throw new UnauthorizedException('Invalid credentials');
    }

    async login(user: AdminUserDocument) {
        const payload = {
            username: user.username,
            sub: user._id,
        };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }
}