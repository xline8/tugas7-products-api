import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './product.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 10000000,
      category: 'Elektronik',
      stock: 10,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 2,
      name: 'Mouse',
      price: 150000,
      category: 'Aksesoris',
      stock: 50,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 3,
      name: 'Keyboard',
      price: 300000,
      category: 'Aksesoris',
      stock: 30,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 4,
      name: 'Monitor',
      price: 2500000,
      category: 'Elektronik',
      stock: 15,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 5,
      name: 'Headset',
      price: 500000,
      category: 'Audio',
      stock: 25,
      isAvailable: false,
      createdAt: new Date(),
    },
  ];

  private nextId = 6;

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
    }
    return product;
  }

  findByCategory(category: string): Product[] {
    return this.products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
  }

  findAvailable(): Product[] {
    return this.products.filter((p) => p.stock > 0 && p.isAvailable === true);
  }

  create(createProductDto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      ...createProductDto,
      createdAt: new Date(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  update(id: number, updateProductDto: UpdateProductDto): Product {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
    }
    this.products[index] = { ...this.products[index], ...updateProductDto };
    return this.products[index];
  }

  remove(id: number): { message: string } {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
    }
    this.products.splice(index, 1);
    return { message: `Produk dengan ID ${id} berhasil dihapus` };
  }
}
