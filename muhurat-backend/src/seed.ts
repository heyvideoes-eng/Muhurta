import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './modules/users/services/users.service';
import { CatalogService } from './modules/catalog/services/catalog.service';
import { UserRole } from './modules/users/entities/user.entity';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  const usersService = app.get(UsersService);
  const catalogService = app.get(CatalogService);

  console.log('🔱 Starting Muhurat Heritage Seeding...');

  // 1. SEED USERS
  try {
      await usersService.create({
        email: 'owner@muhurat.in',
        password: 'MuhuratOwner@2026',
        firstName: 'Master',
        lastName: 'Owner',
        role: UserRole.OWNER
      });

      await usersService.create({
        email: 'admin@muhurat.in',
        password: 'MuhuratAdmin@2026',
        firstName: 'Operations',
        lastName: 'Admin',
        role: UserRole.ADMIN
      });
  } catch (e) {
      console.log('Users already exist or error during user seeding.');
  }

  // 2. SEED PRODUCTS
  const products = [
    {
      name: 'Ethereal Heritage Choker',
      slug: 'ethereal-heritage-choker',
      description: 'Hand-pressed 22K Gold coin motifs with matte finish.',
      price: 18499,
      category: 'Temple Jewellery',
      image_url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
      purity: '22K',
      metal_weight_gm: 14.28,
      status: 'PUBLISHED' as any,
      is_signature_edit: true
    },
    {
      name: 'Sculpted Heritage Studs',
      slug: 'sculpted-heritage-studs',
      description: 'Intricate nakshi work in 22K hallmarked gold.',
      price: 4299,
      category: 'Daily Luxury',
      image_url: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800',
      purity: '22K',
      metal_weight_gm: 4.5,
      status: 'PUBLISHED' as any,
      is_signature_edit: true
    },
    {
      name: 'Victorian Polish Bangle',
      slug: 'victorian-polish-bangle',
      description: 'Heritage texture with modern antique finish.',
      price: 8999,
      category: 'Victorian Polish',
      image_url: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=800',
      purity: '18K',
      metal_weight_gm: 12.0,
      status: 'PUBLISHED' as any,
      is_signature_edit: true
    },
    {
      name: 'Midnight Bloom Necklace',
      slug: 'midnight-bloom-necklace',
      description: 'A masterpiece of black rhodium polish set with Burmese rubies.',
      price: 24999,
      category: 'Signature Edit',
      image_url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
      purity: '22K',
      metal_weight_gm: 22.5,
      status: 'PUBLISHED' as any,
      is_signature_edit: true
    },
    {
      name: 'Azure Heritage Jhumkas',
      slug: 'azure-heritage-jhumkas',
      description: 'Traditional tiered jhumkas with meenakari work and turquoise drops.',
      price: 12499,
      category: 'Temple Jewellery',
      image_url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
      purity: '22K',
      metal_weight_gm: 18.2,
      status: 'PUBLISHED' as any,
      is_signature_edit: true
    }
  ];


  for (const p of products) {
    try {
        await catalogService.create(p);
    } catch (e) {
        console.log(`Product ${p.name} seeding skipped.`);
    }
  }

  console.log('✅ Seeding Complete. Muhurat is ready for business.');
  await app.close();
}

seed();
