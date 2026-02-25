import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async findById(id: string): Promise<UserDocument | null> {
        return this.userModel.findById(id).select('-password').exec();
    }

    async findByEmail(email: string): Promise<UserDocument | null> {
        return this.userModel.findOne({ email }).exec();
    }

    async create(data: Partial<User>): Promise<UserDocument> {
        return this.userModel.create(data);
    }

    async update(id: string, data: Partial<User>): Promise<UserDocument | null> {
        return this.userModel
            .findByIdAndUpdate(id, data, { new: true })
            .select('-password')
            .exec();
    }

    async updatePreferences(
        id: string,
        preferences: User['preferences'],
    ): Promise<UserDocument | null> {
        return this.userModel
            .findByIdAndUpdate(id, { preferences }, { new: true })
            .select('-password')
            .exec();
    }
}
