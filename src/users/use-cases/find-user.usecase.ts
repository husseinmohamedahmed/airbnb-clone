import { QueryFilter } from 'mongoose';
import { User } from '../schemas/user.schema';
import { Injectable } from '@nestjs/common';
import { UserRepository } from '../repository/users.repository';
import { UserResponseDto } from '../dtos/user-response.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class FindUserUsecase {
  constructor(private readonly userModel: UserRepository) {}
  async exec(query: QueryFilter<User>):Promise<UserResponseDto | null> {
    const user = await this.userModel.findOne(query);
    return plainToInstance(UserResponseDto, user?.toObject());
  }
}
