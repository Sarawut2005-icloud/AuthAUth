// src/auth/strategies/jwt.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

// 1. เพิ่ม Type กำหนดว่าใน Token จะมีข้อมูลอะไรบ้าง
type JwtPayload = { sub: string; email: string; role: string };

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(config: ConfigService) {
        super({
             // อ่าน Authorization: Bearer <access_token> จาก request
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            // 2. เปลี่ยนมาอ่านค่าจากตัวแปร JWT_ACCESS_SECRET แทนของเดิม
            secretOrKey: config.get<string>('JWT_ACCESS_SECRET') || '',
        });
    }

    validate(payload: JwtPayload) {
        // 3. เพิ่ม role เข้าไปตอน return ค่ากลับไปให้ระบบ
        return { userId: payload.sub, email: payload.email, role: payload.role };
    }
}