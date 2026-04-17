import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type VendorDocument = Vendor & Document;

@ObjectType()
@Schema({ timestamps: true })
export class Vendor {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field()
  @Prop({ required: true, unique: true })
  email: string;

  @Field({ nullable: true })
  @Prop()
  phone?: string;

  @Field({ nullable: true })
  @Prop()
  businessName?: string;

  @Field({ nullable: true })
  @Prop()
  specialty?: string; // microblading | lamination | tinting | threading | shaping

  @Field(() => [String], { nullable: true })
  @Prop({ type: [String], default: [] })
  services?: string[];

  @Field({ nullable: true })
  @Prop()
  profileImageUrl?: string;

  @Field()
  @Prop({ default: false })
  emailVerified: boolean;

  @Field()
  @Prop({ default: true })
  isActive: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const VendorSchema = SchemaFactory.createForClass(Vendor);
