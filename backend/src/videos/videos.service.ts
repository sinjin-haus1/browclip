import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video, VideoDocument, VideoStatus } from './schemas/video.schema';
import { GenerateVideoInput, UpdateVideoInput } from './dto/video.input';

@Injectable()
export class VideosService {
  constructor(@InjectModel(Video.name) private videoModel: Model<VideoDocument>) {}

  async create(input: GenerateVideoInput): Promise<Video> {
    const video = new this.videoModel({
      ...input,
      status: VideoStatus.PENDING,
      hashtags: input.hashtags ?? this.getDefaultHashtags(input.browStyle),
    });
    return video.save();
  }

  async findAll(): Promise<Video[]> {
    return this.videoModel.find().sort({ createdAt: -1 }).exec();
  }

  async findByVendor(vendorId: string): Promise<Video[]> {
    return this.videoModel.find({ vendorId }).sort({ createdAt: -1 }).exec();
  }

  async findById(id: string): Promise<Video> {
    return this.videoModel.findById(id).exec();
  }

  async update(id: string, input: UpdateVideoInput): Promise<Video> {
    return this.videoModel.findByIdAndUpdate(id, input, { new: true }).exec();
  }

  async updateStatus(id: string, status: VideoStatus, extra?: Partial<Video>): Promise<Video> {
    return this.videoModel.findByIdAndUpdate(id, { status, ...extra }, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    await this.videoModel.findByIdAndDelete(id);
    return true;
  }

  private getDefaultHashtags(browStyle: string): string[] {
    const base = ['#browtransformation', '#browtok', '#beautytiktok', '#browsonfleek'];
    switch (browStyle) {
      case 'microblading':
        return [...base, '#microblading', '#microbladingbrows', '# eyebrowembroidery'];
      case 'lamination':
        return [...base, '#browlamination', '#browlam', '#lyft'];
      case 'tinting':
        return [...base, '#browtint', '#tintbrows', '#browcolor'];
      case 'threading':
        return [...base, '#threading', '#threadingbrows', '#shaping'];
      default:
        return [...base, '#browart', '#browshape'];
    }
  }
}
