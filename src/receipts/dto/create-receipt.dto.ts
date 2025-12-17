import { IsObject, IsString } from 'class-validator';

export class CreateReceiptDto {
  @IsString()
  rawText: string;

  @IsObject()
  data: Record<string, any>;
}
