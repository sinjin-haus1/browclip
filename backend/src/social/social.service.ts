import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SocialService {
  constructor(private configService: ConfigService) {}

  async postToTikTok(videoUrl: string, caption: string, hashtags: string[]): Promise<{ postId: string }> {
    const accessToken = this.configService.get('TIKTOK_ACCESS_TOKEN');
    const appId = this.configService.get('TIKTOK_APP_ID');
    const appSecret = this.configService.get('TIKTOK_APP_SECRET');

    if (!accessToken || !appId) {
      throw new Error('TikTok API not configured');
    }

    // TikTok API v2 post video endpoint
    const tokenUrl = `https://open.tiktokapis.com/v2/post/publish/link/`;
    const response = await fetch(tokenUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        video_url: videoUrl,
        title: `${caption}\n\n${hashtags.join(' ')}`,
        privacy_level: 'public',
        brand_category: 'beauty',
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`TikTok post failed: ${err}`);
    }

    const data = await response.json();
    return { postId: data?.post_id ?? `tt_${Date.now()}` };
  }

  async postToInstagram(videoUrl: string, caption: string, hashtags: string[]): Promise<{ postId: string }> {
    const accessToken = this.configService.get('INSTAGRAM_ACCESS_TOKEN');
    const accountId = this.configService.get('INSTAGRAM_ACCOUNT_ID');

    if (!accessToken || !accountId) {
      throw new Error('Instagram API not configured');
    }

    // Create container first
    const containerRes = await fetch(
      `https://graph.facebook.com/v18.0/${accountId}/media`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          video_url: videoUrl,
          caption: `${caption}\n\n${hashtags.join(' ')}`,
          media_type: 'REELS',
          access_token: accessToken,
        }),
      },
    );

    if (!containerRes.ok) {
      throw new Error('Instagram container creation failed');
    }

    const container = await containerRes.json();

    // Publish
    const publishRes = await fetch(
      `https://graph.facebook.com/v18.0/${accountId}/media_publish`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creation_id: container.id,
          access_token: accessToken,
        }),
      },
    );

    if (!publishRes.ok) {
      throw new Error('Instagram publish failed');
    }

    const published = await publishRes.json();
    return { postId: published.id ?? `ig_${Date.now()}` };
  }

  async postToYouTube(videoUrl: string, title: string, description: string, hashtags: string[]): Promise<{ postId: string }> {
    const accessToken = this.configService.get('YOUTUBE_ACCESS_TOKEN');

    if (!accessToken) {
      throw new Error('YouTube API not configured');
    }

    // Upload via YouTube Data API v3
    const res = await fetch('https://www.googleapis.com/upload/youtube/v3/videos', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        snippet: { title, description: `${description}\n\n${hashtags.join(' ')}`, tags: hashtags.slice(0, 15) },
        status: { privacyStatus: 'public', selfDeclaredMadeForKids: false },
      }),
    });

    if (!res.ok) {
      throw new Error('YouTube upload failed');
    }

    const data = await res.json();
    return { postId: data.id ?? `yt_${Date.now()}` };
  }
}
