import { Injectable } from '@nestjs/common';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { ConfigService } from '@nestjs/config';
import { VideosService } from './videos.service';
import { CloudinaryService } from './cloudinary.service';
import { VideoStatus, VideoAspect } from './schemas/video.schema';

const execAsync = promisify(exec);

@Injectable()
export class VideoGeneratorService {
  constructor(
    private videosService: VideosService,
    private cloudinaryService: CloudinaryService,
    private configService: ConfigService,
  ) {}

  async generate(videoId: string): Promise<void> {
    try {
      const video = await this.videosService.findById(videoId);
      if (!video) throw new Error('Video not found');

      await this.videosService.updateStatus(videoId, VideoStatus.PROCESSING);

      const workDir = `/tmp/browclip/${uuidv4()}`;
      fs.mkdirSync(workDir, { recursive: true });

      const outputFile = path.join(workDir, `output_${uuidv4()}.mp4`);
      const aspect = this.getAspectDimensions(video.aspectRatio || VideoAspect.TIKTOK);

      const captions = this.getBrowCaptions(video.browStyle, video.title);
      const captionFile = path.join(workDir, 'captions.txt');
      fs.writeFileSync(captionFile, captions);

      // Build FFmpeg command
      const cmd = this.buildFFmpegCommand(
        video.beforeImageUrl!,
        video.afterImageUrl!,
        outputFile,
        aspect,
        captions,
      );

      await execAsync(cmd, { cwd: workDir });

      const uploadedUrl = await this.cloudinaryService.uploadVideo(outputFile);
      const thumbnailUrl = await this.cloudinaryService.getVideoThumbnail(uploadedUrl);

      await this.videosService.updateStatus(videoId, VideoStatus.READY, {
        generatedVideoUrl: uploadedUrl,
        thumbnailUrl,
      });

      // Cleanup
      fs.rmSync(workDir, { recursive: true, force: true });
    } catch (error) {
      await this.videosService.updateStatus(videoId, VideoStatus.FAILED, {
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  private getAspectDimensions(aspect: VideoAspect): { w: number; h: number } {
    switch (aspect) {
      case VideoAspect.TIKTOK: return { w: 1080, h: 1920 };
      case VideoAspect.INSTAGRAM: return { w: 1080, h: 1080 };
      case VideoAspect.YOUTUBE: return { w: 1920, h: 1080 };
      default: return { w: 1080, h: 1920 };
    }
  }

  private getBrowCaptions(browStyle: string, title: string): string[] {
    const captions: Record<string, string[]> = {
      microblading: [
        'BROW TRANSFORMATION ✨',
        'The Magic of Microblading 💫',
        '6D Microblading — Hair Stroke Technique',
        'Fresh Brow Work 🔥',
        'Natural Brows, Lasting Results',
      ],
      lamination: [
        'BROW LAMINATION ✨',
        'Laminated to Perfection 💅',
        'The Brow Lamination Effect',
        'Fluffy Brows Energy 🦊',
        'Set & defined brows',
      ],
      tinting: [
        'BROW TINT TRANSFORMATION',
        'Color That Pops 💫',
        'Tinted & Beautiful',
        'Brow Color Refresh ✨',
        'Low Maintenance, High Impact',
      ],
      threading: [
        'BROW SHAPING ✨',
        'Precise Threading Art',
        'Clean Shape Energy 💫',
        'Perfectly Shaped Brows',
        'The Perfect Arch',
      ],
      hybrid: [
        'HYBRID BROW 💫',
        'The Best of Both Worlds',
        'Combined Brow Technique',
        'Master Brow Work ✨',
        'Pro Brow Transformation',
      ],
    };
    return captions[browStyle] ?? captions['hybrid'];
  }

  private buildFFmpegCommand(
    beforeUrl: string,
    afterUrl: string,
    output: string,
    aspect: { w: number; h: number },
    captions: string[],
  ): string {
    const { w, h } = aspect;
    const filter = `
      color=c=black:s=${w}x${h}:d=1[base];
      [base][0:v]overlay=x=0:y=0:shortest=1[bg1];
      [bg1][1:v]overlay=x=0:y=0:shortest=1:enable='between(t,1,3)'[v1];
      [v1]drawtext=text='${captions[0]}':fontsize=72:fontcolor=white:x=(w-text_w)/2:y=h-200:enable='between(t,0,3)'[v2];
      [v2]drawtext=text='${captions[1]}':fontsize=64:fontcolor=white:x=(w-text_w)/2:y=h-180:enable='between(t,3,5.5)'[v3];
      [v3]drawtext=text='${captions[2]}':fontsize=56:fontcolor=white:x=(w-text_w)/2:y=h-160:enable='between(t,5.5,8)'[v4];
      [v4]drawtext=text='${captions[3]}':fontsize=56:fontcolor=white:x=(w-text_w)/2:y=h-150:enable='between(t,8,11)'[v5];
      [v5]drawtext=text='${captions[4]}':fontsize=52:fontcolor=white:x=(w-text_w)/2:y=h-140:enable='between(t,11,14)';
    `.replace(/\s+/g, '');

    return `ffmpeg -y -loop 1 -i "${beforeUrl}" -loop 1 -i "${afterUrl}" -filter_complex "${filter}" -t 14 -c:v libx264 -preset fast -pix_fmt yuv420p "${output}" 2>&1`;
  }
}
