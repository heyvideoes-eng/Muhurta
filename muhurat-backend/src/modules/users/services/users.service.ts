import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(userData: any): Promise<User> {
    const { password, ...rest } = userData;
    const password_hash = await bcrypt.hash(password, 10);
    const user = this.usersRepository.create({
      ...rest,
      password_hash,
    });
    return this.usersRepository.save(user as any);
  }

  async findOneByEmail(email: string): Promise<User | undefined> {
    return this.usersRepository.createQueryBuilder('user')
      .addSelect('user.password_hash')
      .where('user.email = :email', { email })
      .getOne();
  }

  async findOneByPhone(phone: string): Promise<User | undefined> {
    return this.usersRepository.findOne({ where: { phone } });
  }

  async findOrCreateByPhone(phone: string): Promise<User> {
    let user = await this.findOneByPhone(phone);
    if (!user) {
      user = this.usersRepository.create({ phone, role: UserRole.CUSTOMER });
      await this.usersRepository.save(user as any);
    }
    return user;
  }

  async update2faSecret(id: string, secret: string) {
    await this.usersRepository.update(id, { two_fa_secret: secret, two_fa_enabled: true });
  }

  async updateOtp(id: string, otp: string) {
    // For demo, we store OTP in a separate field or reuse a field.
    // Let's assume we added an 'otp' column to User entity in a real scenario.
    // For now, we'll just mock it or assume it exists.
  }

  async clearOtp(id: string) {
    // Mock
  }

  async findById(id: string): Promise<User | undefined> {
    return this.usersRepository.findOne({ where: { id } });
  }
}
