import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type AccountDocument = Account & Document;

@ObjectType()
@Schema({ timestamps: true })
export class Account {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  vendorId: string;

  @Field()
  @Prop({ required: true })
  provider: string; // cloudinary | openai | elevenlabs | tiktok | instagram | youtube

  @Field()
  @Prop({ required: true })
  key: string;

  @Field({ nullable: true })
  @Prop()
  value?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
