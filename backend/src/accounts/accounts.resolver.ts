import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { AccountsService } from './accounts.service';

@Resolver()
export class AccountsResolver {
  constructor(private readonly accountsService: AccountsService) {}

  @Mutation(() => Boolean)
  async setCredential(
    @Args('vendorId') vendorId: string,
    @Args('provider') provider: string,
    @Args('value') value: string,
  ): Promise<boolean> {
    await this.accountsService.setCredential(vendorId, provider, value);
    return true;
  }

  @Query(() => String, { nullable: true })
  async getCredential(@Args('vendorId') vendorId: string, @Args('provider') provider: string): Promise<string | null> {
    return this.accountsService.getCredential(vendorId, provider);
  }

  @Mutation(() => Boolean)
  async deleteCredential(@Args('vendorId') vendorId: string, @Args('provider') provider: string): Promise<boolean> {
    return this.accountsService.deleteCredential(vendorId, provider);
  }
}
