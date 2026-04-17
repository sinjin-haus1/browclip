import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Account, AccountDocument } from './schemas/account.schema';

@Injectable()
export class AccountsService {
  constructor(@InjectModel(Account.name) private accountModel: Model<AccountDocument>) {}

  async setCredential(vendorId: string, provider: string, value: string): Promise<Account> {
    return this.accountModel.findOneAndUpdate(
      { vendorId, provider },
      { vendorId, provider, key: provider, value },
      { upsert: true, new: true },
    ).exec();
  }

  async getCredential(vendorId: string, provider: string): Promise<string | null> {
    const account = await this.accountModel.findOne({ vendorId, provider }).exec();
    return account?.value ?? null;
  }

  async deleteCredential(vendorId: string, provider: string): Promise<boolean> {
    await this.accountModel.deleteOne({ vendorId, provider }).exec();
    return true;
  }
}
