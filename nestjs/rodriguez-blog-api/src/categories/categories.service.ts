import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { Post } from '../posts/post.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
    @InjectRepository(Post) private readonly posts: Repository<Post>,
  ) {}

  async create(dto: CreateCategoryDto) {
    const name = dto.name.trim();
    const slug = dto.slug ?? slugify(name);
    await this.checkUnique(name, slug);
    return this.categories.save(this.categories.create({ ...dto, name, slug }));
  }

  findAll() {
    return this.categories.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string) {
    const category = await this.categories.findOneBy({ id });
    if (!category) throw new NotFoundException('Categoría no encontrada');
    return category;
  }

  async findBySlug(slug: string) {
    const category = await this.categories.findOneBy({ slug });
    if (!category) throw new NotFoundException('Categoría no encontrada');
    return category;
  }

  async update(id: string, dto: UpdateCategoryDto) {
    const category = await this.findOne(id);
    const name = dto.name?.trim() ?? category.name;
    const slug = dto.slug ?? (dto.name ? slugify(name) : category.slug);
    await this.checkUnique(name, slug, id);
    return this.categories.save(Object.assign(category, dto, { name, slug }));
  }

  async remove(id: string) {
    const category = await this.findOne(id);
    if (await this.posts.existsBy({ category: { id } })) {
      throw new ConflictException('La categoría contiene publicaciones');
    }
    await this.categories.remove(category);
  }

  private async checkUnique(name: string, slug: string, id?: string) {
    if (!name || !slug) throw new BadRequestException('Nombre o slug inválido');
    const existing = await this.categories.find({
      where: [{ name }, { slug }],
    });
    if (existing.some((category) => category.id !== id))
      throw new ConflictException('Categoría o slug repetido');
  }
}
