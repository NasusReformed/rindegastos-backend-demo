import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Receipt extends Document {
  @Prop({ required: true })
  rawText: string;

  @Prop({ type: Object })
  data: Record<string, any>;
}

export const ReceiptSchema = SchemaFactory.createForClass(Receipt);
