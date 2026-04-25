import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/services/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    if (user && await bcrypt.compare(pass, user.password_hash)) {
      const { password_hash, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any, twoFaToken?: string) {
    if (user.two_fa_enabled) {
      if (!twoFaToken) {
        return { two_fa_required: true, userId: user.id };
      }
      const isTokenValid = await this.verify2faToken(user.two_fa_secret, twoFaToken);
      if (!isTokenValid) {
        throw new UnauthorizedException('Invalid 2FA token');
      }
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      }
    };
  }

  async generate2faSecret(user: any) {
    // Conceptual: Use speakeasy to generate secret and QR code
    const secret = 'JBSWY3DPEHPK3PXP'; // Simulated secret
    await this.usersService.update2faSecret(user.id, secret);
    return { secret };
  }

  private async verify2faToken(secret: string, token: string): Promise<boolean> {
    // Conceptual: Use speakeasy to verify token
    return token === '123456'; // Simulated verification for demo
  }

  async sendOtp(phone: string) {
    const user = await this.usersService.findOrCreateByPhone(phone);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    await this.usersService.updateOtp(user.id, otp);
    
    console.log(`[OTP] Sent ${otp} to ${phone}`);
    
    return { message: 'OTP sent successfully' };
  }

  async verifyOtp(phone: string, otp: string) {
    const user = await this.usersService.findOneByPhone(phone);
    
    if (!user || user.otp_code !== otp || user.otp_expires_at < new Date()) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    await this.usersService.clearOtp(user.id);
    
    return this.login(user);
  }

  async loginWithGoogle(googleUser: any) {
    let user = await this.usersService.findOneByEmail(googleUser.email);

    if (!user) {
      user = await this.usersService.create({
        email: googleUser.email,
        firstName: googleUser.firstName,
        lastName: googleUser.lastName,
        password: Math.random().toString(36).slice(-16), // Random password for OAuth users
      });
    }

    return this.login(user);
  }
}

