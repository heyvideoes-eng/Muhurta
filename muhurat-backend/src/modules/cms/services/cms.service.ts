import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Editorial } from '../entities/editorial.entity';
import { Banner } from '../entities/banner.entity';

@Injectable()
export class CMSService {
  constructor(
    @InjectRepository(Editorial)
    private editorialRepository: Repository<Editorial>,
    @InjectRepository(Banner)
    private bannerRepository: Repository<Banner>,
  ) {}

  async getHomepageData() {
    const banners = await this.bannerRepository.find({ where: { is_active: true }, order: { display_order: 'ASC' } });
    const editorials = await this.editorialRepository.find({ where: { is_active: true }, order: { display_order: 'ASC' } });
    
    return {
      hero: banners[0],
      stories: editorials,
      secondary_banners: banners.slice(1),
    };
  }

  async createEditorial(data: any) {
    const editorial = this.editorialRepository.create(data);
    return this.editorialRepository.save(editorial);
  }
}
