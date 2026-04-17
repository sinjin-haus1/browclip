import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { Social, SocialSchema } from './schemas/social.schema';
import { SocialResolver } from './social.resolver';
import { SocialService } from './social.service';

@Module({
  imports: [
    GraphQLModule.forRoot({ driver: ApolloDriver, autoSchemaFile: true, sortSchema: true }),
  ],
  providers: [SocialResolver, SocialService],
  exports: [SocialService],
})
export class SocialModule {}
