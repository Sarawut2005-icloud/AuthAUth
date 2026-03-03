import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true }) // เก็บเวลาสร้าง (createdAt) และแก้ไข (updatedAt) อัตโนมัติ
export class Product {
    @Prop({ required: true, trim: true })
    name: string;

    @Prop({ required: true })
    price: number;

    @Prop({ required: true })
    description: string;

    @Prop({ default: 0 })
    stock: number;

    @Prop({ default: 'general' })
    category: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);