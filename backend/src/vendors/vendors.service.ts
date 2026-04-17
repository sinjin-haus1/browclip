import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Vendor, VendorDocument } from './schemas/vendor.schema';
import { CreateVendorInput, UpdateVendorInput } from './dto/vendor.input';

@Injectable()
export class VendorsService {
  constructor(@InjectModel(Vendor.name) private vendorModel: Model<VendorDocument>) {}

  async create(input: CreateVendorInput): Promise<Vendor> {
    const vendor = new this.vendorModel(input);
    return vendor.save();
  }

  async findAll(): Promise<Vendor[]> {
    return this.vendorModel.find({ isActive: true }).exec();
  }

  async findById(id: string): Promise<Vendor> {
    return this.vendorModel.findById(id).exec();
  }

  async findByEmail(email: string): Promise<Vendor> {
    return this.vendorModel.findOne({ email }).exec();
  }

  async update(id: string, input: UpdateVendorInput): Promise<Vendor> {
    return this.vendorModel.findByIdAndUpdate(id, input, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    await this.vendorModel.findByIdAndUpdate(id, { isActive: false });
    return true;
  }
}
