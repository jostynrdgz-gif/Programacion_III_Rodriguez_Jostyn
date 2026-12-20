import {
  IsBoolean,
  IsOptional,
  IsString,
  IsUUID,
  Length,
} from 'class-validator';

export class CreatePostDto {
  @IsString() @Length(5, 200) title!: string;
  @IsString() @Length(10, 50000) content!: string;
  @IsUUID('4') categoryId!: string;
  @IsOptional() @IsUUID('4') authorId?: string | null;
  @IsOptional() @IsBoolean() published?: boolean;
}
