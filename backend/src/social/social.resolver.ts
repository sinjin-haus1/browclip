import { Resolver, Mutation, Args, Query, ID } from '@nestjs/graphql';
import { SocialService } from './social.service';
import { Social } from './schemas/social.schema';
import { SocialPlatform } from './schemas/social.schema';

@Resolver(() => Social)
export class SocialResolver {
  constructor(private readonly socialService: SocialService) {}

  @Mutation(() => String)
  async postVideoToSocial(
    @Args('videoUrl') videoUrl: string,
    @Args('caption') caption: string,
    @Args('hashtags', { type: () => [String] }) hashtags: string[],
    @Args('platform', { type: () => SocialPlatform }) platform: SocialPlatform,
  ): Promise<string> {
    let result: { postId: string };
    switch (platform) {
      case SocialPlatform.TIKTOK:
        result = await this.socialService.postToTikTok(videoUrl, caption, hashtags);
        break;
      case SocialPlatform.INSTAGRAM:
        result = await this.socialService.postToInstagram(videoUrl, caption, hashtags);
        break;
      case SocialPlatform.YOUTUBE:
        result = await this.socialService.postToYouTube(videoUrl, caption, caption, hashtags);
        break;
    }
    return result.postId;
  }
}
