import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { VideosService } from './videos.service';
import { VideoGeneratorService } from './video-generator.service';
import { Video } from './schemas/video.schema';
import { GenerateVideoInput, UpdateVideoInput } from './dto/video.input';

@Resolver(() => Video)
export class VideosResolver {
  constructor(
    private readonly videosService: VideosService,
    private readonly videoGeneratorService: VideoGeneratorService,
  ) {}

  @Query(() => [Video])
  async videos(): Promise<Video[]> {
    return this.videosService.findAll();
  }

  @Query(() => Video, { nullable: true })
  async video(@Args('id', { type: () => ID }) id: string): Promise<Video> {
    return this.videosService.findById(id);
  }

  @Query(() => [Video])
  async videosByVendor(@Args('vendorId') vendorId: string): Promise<Video[]> {
    return this.videosService.findByVendor(vendorId);
  }

  @Mutation(() => Video)
  async generateVideo(@Args('input') input: GenerateVideoInput): Promise<Video> {
    const video = await this.videosService.create(input);
    // Fire and forget — generation runs async
    this.videoGeneratorService.generate(video._id.toString()).catch(console.error);
    return video;
  }

  @Mutation(() => Video)
  async updateVideo(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateVideoInput,
  ): Promise<Video> {
    return this.videosService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteVideo(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.videosService.delete(id);
  }

  @Mutation(() => Video)
  async regenerateVideo(@Args('id', { type: () => ID }) id: string): Promise<Video> {
    this.videoGeneratorService.generate(id).catch(console.error);
    return this.videosService.findById(id);
  }
}
