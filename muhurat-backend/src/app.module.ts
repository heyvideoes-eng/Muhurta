import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { CheckoutModule } from './modules/checkout/checkout.module';
import { CMSModule } from './modules/cms/cms.module';
import { AIModule } from './modules/ai/ai.module';
import { ConciergeModule } from './modules/concierge/concierge.module';
import { GiftsModule } from './modules/gifts/gifts.module';
import { MediaModule } from './modules/media/media.module';
import { PaymentsModule } from './modules/payments/payments.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 10,
    }]),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const databaseUrl = configService.get<string>('DATABASE_URL');
        
        if (databaseUrl) {
          // Production Mode: PostgreSQL
          return {
            type: 'postgres',
            url: databaseUrl,
            autoLoadEntities: true,
            synchronize: configService.get('NODE_ENV') !== 'production',
            ssl: {
              rejectUnauthorized: false, // Required for many cloud DB providers like Railway/Supabase
            },
          };
        } else {
          // Local/Development Mode: SQLite
          return {
            type: 'sqlite',
            database: 'muhurat.sqlite',
            autoLoadEntities: true,
            synchronize: true,
          };
        }
      },
    }),
    AuthModule,
    UsersModule,
    CatalogModule,
    CheckoutModule,
    CMSModule,
    AIModule,
    ConciergeModule,
    GiftsModule,
    MediaModule,
    PaymentsModule,
  ],
})
export class AppModule {}


