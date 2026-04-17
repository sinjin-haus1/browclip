import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type VideoDocument = Video & Document;

export enum BrowStyle {
  MICROBLADING = 'microblading',
  LAMINATION = 'lamination',
  TINTING = 'tinting',
  THREADING = 'threading',
  SHAPING = 'shaping',
  HYBRID = 'hybrid',
}

export enum VideoStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed',
}

export enum VideoAspect {
  TIKTOK = '9:16',
  INSTAGRAM = '1:1',
  YOUTUBE = '16:9',
}

@ObjectType()
@Schema({ timestamps: true })
export class Video {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  vendorId: string;

  @Field()
  @Prop({ required: true })
  title: string;

  @Field({ nullable: true })
  @Prop()
  beforeImageUrl?: string;

  @Field({ nullable: true })
  @Prop()
  afterImageUrl?: string;

  @Field({ nullable: true })
  @Prop()
  generatedVideoUrl?: string;

  @Field({ nullable: true })
  @Prop()
  thumbnailUrl?: string;

  @Field(() => BrowStyle)
  @Prop({ required: true, enum: BrowStyle, default: BrowStyle.MICROBLADING })
  browStyle: BrowStyle;

  @Field(() => VideoStatus)
  @Prop({ required: true, enum: VideoStatus, default: VideoStatus.PENDING })
  status: VideoStatus;

  @Field(() => VideoAspect)
  @Prop({ required: true, enum: VideoAspect, default: VideoAspect.TIKTOK })
  aspectRatio: VideoAspect;

  @Field({ nullable: true })
  @Prop()
  caption?: string;

  @Field(() => [String], { nullable: true })
  @Prop({ type: [String], default: [] })
  hashtags?: string[];

  @Field({ nullable: true })
  @Prop()
  duration?: number;

  @Field({ nullable: true })
  @Prop()
  views?: number;

  @Field({ nullable: true })
  @Prop()
  tiktokPostId?: string;

  @Field({ nullable: true })
  @Prop()
  instagramPostId?: string;

  @Field({ nullable: true })
  @Prop()
  youtubePostId?: string;

  @Field({ nullable: true })
  @Prop()
  errorMessage?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const VideoSchema = SchemaFactory.createForClass(Video);
