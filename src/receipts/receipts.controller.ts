import { Controller, Post, Body } from '@nestjs/common';
import { ReceiptsService } from './receipts.service';
import { CreateReceiptDto } from './dto/create-receipt.dto';

@Controller('receipts')
export class ReceiptsController {
  constructor(private readonly receiptsService: ReceiptsService) {}

  @Post()
  async createReceipt(@Body() dto: CreateReceiptDto) {
    console.log('dto:', dto);
    return this.receiptsService.create(dto.rawText, dto.data);
  }
}
