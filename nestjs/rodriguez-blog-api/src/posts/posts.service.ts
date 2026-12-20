import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../categories/category.entity';
import { User } from '../users/user.entity';
import { Post } from './post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post) private readonly posts: Repository<Post>,
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  async create(dto: CreatePostDto) {
    const slug = await this.uniqueSlug(dto.title);
    const category = await this.category(dto.categoryId);
    const author = await this.author(dto.authorId);
    return this.posts.save(
      this.posts.create({
        title: dto.title.trim(),
        slug,
        content: dto.content,
        published: dto.published ?? false,
        category,
        author,
      }),
    );
  }

  findAll() {
    return this.posts.find({
      relations: { category: true, author: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const post = await this.posts.findOne({
      where: { id },
      relations: { category: true, author: true },
    });
    if (!post) throw new NotFoundException('Publicación no encontrada');
    return post;
  }

  async findBySlug(slug: string) {
    const post = await this.posts.findOne({
      where: { slug },
      relations: { category: true, author: true },
    });
    if (!post) throw new NotFoundException('Publicación no encontrada');
    return post;
  }

  async update(id: string, dto: UpdatePostDto) {
    const post = await this.findOne(id);
    if (dto.title !== undefined) {
      post.slug = await this.uniqueSlug(dto.title, id);
      post.title = dto.title.trim();
    }
    if (dto.content !== undefined) post.content = dto.content;
    if (dto.published !== undefined) post.published = dto.published;
    if (dto.categoryId !== undefined)
      post.category = await this.category(dto.categoryId);
    if (dto.authorId !== undefined)
      post.author = await this.author(dto.authorId);
    return this.posts.save(post);
  }

  async remove(id: string) {
    await this.posts.remove(await this.findOne(id));
  }

  private async category(id: string) {
    const category = await this.categories.findOneBy({ id });
    if (!category) throw new NotFoundException('Categoría no encontrada');
    return category;
  }

  private async author(id?: string | null) {
    if (!id) return null;
    const user = await this.users.findOneBy({ id });
    if (!user) throw new NotFoundException('Autor no encontrado');
    return user;
  }

  private async uniqueSlug(title: string, id?: string) {
    const slug = slugify(title);
    if (!slug) throw new BadRequestException('Título inválido');
    const existing = await this.posts.findOneBy({ slug });
    if (existing && existing.id !== id)
      throw new ConflictException('El título ya existe');
    return slug;
  }
}
