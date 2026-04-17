import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class CloudinaryService {
  constructor(private configService: ConfigService) {
    cloudinary.config({
      cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get('CLOUDINARY_API_SECRET'),
    });
  }

  async uploadImage(filePath: string, folder = 'browclip'): Promise<string> {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      transformation: [{ quality: 'auto', fetch_format: 'auto' }],
    });
    return result.secure_url;
  }

  async uploadVideo(filePath: string, folder = 'browclip/videos'): Promise<string> {
    const result = await cloudinary.uploader.upload_large(filePath, {
      folder,
      resource_type: 'video',
      transformation: [{ quality: 'auto', fetch_format: 'mp4' }],
    });
    return result.secure_url;
  }

  async getVideoThumbnail(videoUrl: string): Promise<string> {
    const publicId = this.extractPublicId(videoUrl);
    return cloudinary.url(publicId, { format: 'jpg', cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME') });
  }

  private extractPublicId(url: string): string {
    const match = url.match(/\/upload\/(.+)\./);
    return match ? match[1] : '';
  }
}
