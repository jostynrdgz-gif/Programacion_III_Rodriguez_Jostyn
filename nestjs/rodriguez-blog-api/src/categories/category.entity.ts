import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Post } from '../posts/post.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ length: 80, unique: true }) name!: string;
  @Column({ length: 100, unique: true }) slug!: string;
  @Column({ type: 'text', default: '' }) description!: string;
  @Column({ default: true }) isActive!: boolean;
  @OneToMany(() => Post, (post) => post.category) posts!: Post[];
  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt!: Date;
}
