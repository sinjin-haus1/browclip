import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { VendorsService } from './vendors.service';
import { Vendor } from './schemas/vendor.schema';
import { CreateVendorInput, UpdateVendorInput } from './dto/vendor.input';

@Resolver(() => Vendor)
export class VendorsResolver {
  constructor(private readonly vendorsService: VendorsService) {}

  @Query(() => [Vendor])
  async vendors(): Promise<Vendor[]> {
    return this.vendorsService.findAll();
  }

  @Query(() => Vendor, { nullable: true })
  async vendor(@Args('id', { type: () => ID }) id: string): Promise<Vendor> {
    return this.vendorsService.findById(id);
  }

  @Query(() => Vendor, { nullable: true })
  async vendorByEmail(@Args('email') email: string): Promise<Vendor> {
    return this.vendorsService.findByEmail(email);
  }

  @Mutation(() => Vendor)
  async createVendor(@Args('input') input: CreateVendorInput): Promise<Vendor> {
    return this.vendorsService.create(input);
  }

  @Mutation(() => Vendor)
  async updateVendor(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateVendorInput,
  ): Promise<Vendor> {
    return this.vendorsService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteVendor(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.vendorsService.delete(id);
  }
}
