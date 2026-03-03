import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
// 1. นำเข้า UserRole ที่เราเพิ่งสร้างในขั้นตอนที่ 5 เข้ามาด้วย
import { User, UserDocument, UserRole } from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async findByEmail(email: string) {
        return this.userModel.findOne({ email }).exec();
    }

    // --- ของเดิมของคุณ (ขออนุญาตคอมเมนต์ไว้นะครับ เพราะใบงานใหม่เราจะใช้ตัวล่างแทน) ---
    // async findByEmailWithPassword(email: string) {
    //     return this.userModel.findOne({ email }).select('+passwordHash').exec();
    // }

    // --- 🟢 ส่วนที่เพิ่มเข้ามาใหม่ ตามใบงานขั้นตอนที่ 6 ---

    // 2. ใช้ตอน login: ต้องสั่งให้ดึงทั้ง passwordHash และ refreshTokenHash ออกมาจากฐานข้อมูล
    async findByEmailWithSecrets(email: string) {
        return this.userModel.findOne({ email }).select('+passwordHash +refreshTokenHash').exec();
    }

    // 3. ใช้ตอนขอ token ใหม่ (refresh): ต้องดึงแค่ refreshTokenHash
    async findByIdWithRefresh(userId: string) {
        return this.userModel.findById(userId).select('+refreshTokenHash').exec();
    }

    // 4. แก้ไขฟังก์ชัน create เดิมของคุณ ให้รองรับการบันทึก Role ด้วย
    async create(data: { email: string; passwordHash: string; role?: UserRole }) {
        const newUser = new this.userModel({
            email: data.email,
            passwordHash: data.passwordHash,
            role: data.role ?? 'user', // ถ้าไม่ได้ระบุสิทธิ์มา ให้ตั้งค่าเริ่มต้นเป็น 'user'
        });
        return newUser.save();
    }

    // 5. สร้างฟังก์ชันสำหรับบันทึกและลบ Refresh Token (ใช้ตอน Login / Logout)
    async setRefreshTokenHash(userId: string, refreshTokenHash: string | null) {
        return this.userModel.updateOne({ _id: userId }, { refreshTokenHash }).exec();
    }

    // 6. สร้างฟังก์ชันสำหรับเปลี่ยนสิทธิ์ผู้ใช้งาน
    async setRole(userId: string, role: UserRole) {
        return this.userModel.updateOne({ _id: userId }, { role }).exec();
    }
}