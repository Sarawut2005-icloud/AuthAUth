import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async findByEmail(email: string) {
        return this.userModel.findOne({ email }).exec();
    }

    async findByEmailWithPassword(email: string) {
        return this.userModel.findOne({ email }).select('+passwordHash').exec();
    }

    async create(data: { email: string; passwordHash: string }) {
        const newUser = new this.userModel(data);
        return newUser.save();
    }
}