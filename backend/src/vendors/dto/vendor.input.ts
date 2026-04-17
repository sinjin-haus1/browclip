import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsOptional, IsArray } from 'class-validator';

@InputType()
export class CreateVendorInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  @IsOptional()
  phone?: string;

  @Field({ nullable: true })
  @IsOptional()
  businessName?: string;

  @Field({ nullable: true })
  @IsOptional()
  specialty?: string;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  services?: string[];
}

@InputType()
export class UpdateVendorInput {
  @Field({ nullable: true })
  @IsOptional()
  name?: string;

  @Field({ nullable: true })
  @IsOptional()
  phone?: string;

  @Field({ nullable: true })
  @IsOptional()
  businessName?: string;

  @Field({ nullable: true })
  @IsOptional()
  specialty?: string;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  services?: string[];

  @Field({ nullable: true })
  @IsOptional()
  profileImageUrl?: string;
}
