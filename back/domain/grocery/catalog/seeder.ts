import { Injectable } from '@nestjs/common';
import { productsFromReference } from './mapper';
import { GroceryCatalogRepository } from './repository';
import { ObservedProduct } from './type';

@Injectable()
export class GroceryCatalogSeeder {
  constructor(private readonly catalog: GroceryCatalogRepository) {}

  // front/domain/menu/content/carrefour-products.json is the seed, not the live state: it
  // is what the /menu skill reads, and it cannot be written by a browser. Once
  // seeded, runs keep the table current on their own.
  async seed(reference: unknown): Promise<ObservedProduct[]> {
    const products = productsFromReference(reference);
    await this.catalog.record(products);

    return products;
  }
}
