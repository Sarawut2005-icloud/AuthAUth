import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;
// กำหนดประเภทผู้ใช้ (Role) เพื่อใช้ในระบบ RBAC 
export type UserRole = 'user' | 'admin'; 

@Schema({ timestamps: true })
export class User {
    @Prop({ required: true, unique: true, lowercase: true, trim: true, index: true })
    email: string;

    @Prop({ required: true, select: false }) 
    passwordHash: string;

    // เพิ่มฟิลด์ role สำหรับแยกสิทธิ์ Admin และ User 
    @Prop({ required: true, default: 'user' })
    role: UserRole;
    
    // เพิ่มฟิลด์สำหรับเก็บ Hash ของ Refresh Token และตั้งค่าไม่ให้ดึงออกมาโดยตรง 
    @Prop({ type: String, select: false, default: null })
    refreshTokenHash?: string | null;
}

// สร้าง Schema และ Export ออกไปใช้งาน 
export const UserSchema = SchemaFactory.createForClass(User);