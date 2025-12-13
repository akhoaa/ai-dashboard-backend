import { Injectable, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AdminUser, AdminUserDocument } from 'src/database/admin-user.schema';
import { CreateUserDto } from './create-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(AdminUser.name) private adminUserModel: Model<AdminUserDocument>,
    ) { }

    async create(createUserDto: CreateUserDto): Promise<AdminUserDocument> {
        const { username, password } = createUserDto;
        const existingUser = await this.adminUserModel.findOne({ username }).exec();
        if (existingUser) {
            throw new ConflictException('Username already exists');
        }
        const newUser = new this.adminUserModel({ username, password });
        return newUser.save();
    }

    async findOneByUsername(username: string): Promise<AdminUserDocument | null> {
        return this.adminUserModel.findOne({ username }).exec();
    }
}