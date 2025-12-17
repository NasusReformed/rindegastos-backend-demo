import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Receipt } from './schemas/receipt.schema';

@Injectable()
export class ReceiptsService {
  constructor(
    @InjectModel(Receipt.name)
    private receiptModel: Model<Receipt>,
  ) {}

  async create(rawText: string, data: Record<string, any>) {
    return this.receiptModel.create({ rawText, data });
  }
}
