import { InputType, Field, ID, Enum } from '@nestjs/graphql';
import { IsOptional, IsArray, IsEnum } from 'class-validator';
import { BrowStyle, VideoAspect } from '../schemas/video.schema';

@InputType()
export class GenerateVideoInput {
  @Field(() => ID)
  vendorId: string;

  @Field()
  title: string;

  @Field()
  beforeImageUrl: string;

  @Field()
  afterImageUrl: string;

  @Field(() => BrowStyle)
  @IsEnum(BrowStyle)
  browStyle: BrowStyle;

  @Field(() => VideoAspect)
  @IsOptional()
  @IsEnum(VideoAspect)
  aspectRatio?: VideoAspect;

  @Field({ nullable: true })
  @IsOptional()
  caption?: string;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  hashtags?: string[];
}

@InputType()
export class UpdateVideoInput {
  @Field({ nullable: true })
  @IsOptional()
  title?: string;

  @Field({ nullable: true })
  @IsOptional()
  beforeImageUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  afterImageUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  generatedVideoUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  thumbnailUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  caption?: string;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  hashtags?: string[];

  @Field({ nullable: true })
  @IsOptional()
  tiktokPostId?: string;

  @Field({ nullable: true })
  @IsOptional()
  instagramPostId?: string;

  @Field({ nullable: true })
  @IsOptional()
  youtubePostId?: string;
}
