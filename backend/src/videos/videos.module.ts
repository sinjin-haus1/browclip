import { Module, forwardRef } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { Video, VideoSchema } from './schemas/video.schema';
import { VideosResolver } from './videos.resolver';
import { VideosService } from './videos.service';
import { VideoGeneratorService } from './video-generator.service';
import { CloudinaryService } from './cloudinary.service';
import { VendorsModule } from '../vendors/vendors.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Video.name, schema: VideoSchema }]),
    GraphQLModule.forRoot({ driver: ApolloDriver, autoSchemaFile: true, sortSchema: true }),
    forwardRef(() => VendorsModule),
  ],
  providers: [VideosResolver, VideosService, VideoGeneratorService, CloudinaryService],
  exports: [VideosService, VideoGeneratorService],
})
export class VideosModule {}
