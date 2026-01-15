import * as fs from 'fs';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateSistemDto } from './dto/create-sistem.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Item } from './entities/sistem.entity';

@Injectable()
export class SistemService {
  constructor(
    @InjectModel(Item)
    private readonly sistemModel: typeof Item,
  ) {}

  findOne(name: Record<string, any>): Promise<Item | null> {
    return this.sistemModel.findOne({
      where: name,
    });
  }

  async create(item: CreateSistemDto): Promise<Item | any> {
    const myfile = 'budget.txt';
    if (!Array.isArray(item)) throw new TypeError('must be array');
    interface it {
      id: number | string;
      newQuantity: number;
      spent: number;
    }
    const results: it[] = [];
    for (let index = 0; index < item.length; index++) {
      const finditem = await this.findOne(item[index]);
      if (!finditem) {
        throw new UnauthorizedException('item already exist');
      }
    }
    const readData = +fs.readFileSync(myfile, 'utf8');
    for (let index = 0; index < item.length; index++) {
      const total = item[index].quantity * item[index].pricePerUnit;
      if (readData < total) {
        throw new UnauthorizedException('not enough money');
      }
      fs.writeFileSync(myfile, String(total), 'utf8');
      const newItem = {
        ...item,
        hasImage: false,
      };
      const created = await this.sistemModel.create({ newItem });
      results.push({ id: created.id, newQuantity: created.quantity, spent: 1 });
    }
    return results;
  }
  async Checkimage(item: CreateSistemDto): Promise<Item | null> {
    const newItem = await this.sistemModel.create({ ...item });
    return newItem;
  }
}
