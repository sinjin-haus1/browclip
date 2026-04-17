import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type SocialDocument = Social & Document;

export enum SocialPlatform {
  TIKTOK = 'tiktok',
  INSTAGRAM = 'instagram',
  YOUTUBE = 'youtube',
}

export enum SocialStatus {
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
  ERROR = 'error',
}

@ObjectType()
@Schema({ timestamps: true })
export class Social {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  vendorId: string;

  @Field(() => SocialPlatform)
  @Prop({ required: true, enum: SocialPlatform })
  platform: SocialPlatform;

  @Field(() => SocialStatus)
  @Prop({ required: true, enum: SocialStatus, default: SocialStatus.DISCONNECTED })
  status: SocialStatus;

  @Field({ nullable: true })
  @Prop()
  accessToken?: string;

  @Field({ nullable: true })
  @Prop()
  refreshToken?: string;

  @Field({ nullable: true })
  @Prop()
  accountId?: string;

  @Field({ nullable: true })
  @Prop()
  accountName?: string;

  @Field({ nullable: true })
  @Prop()
  profileImageUrl?: string;

  @Field({ nullable: true })
  @Prop()
  expiresAt?: Date;

  @Field({ nullable: true })
  @Prop()
  errorMessage?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const SocialSchema = SchemaFactory.createForClass(Social);
