import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserInput } from './dto/create-input.dto';
import { UpdateUserInput } from './dto/update-input.dto';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // find All users

  async getAllUsers() {
    return await this.userRepository.find({
      relations: ['profile'],
    });
  }

  // create a new user
  async createUser(createUserInput: CreateUserInput) {
    const user = this.userRepository.create(createUserInput);
    const savedUser = await this.userRepository.save(user); // ✅ ensures id is generated
    return savedUser;
  }


  // Get user by id
  async getUserById(id: number) {
    return await this.userRepository.findOneByOrFail({id});
  }

//   update the user
  async updateUser(id: number, updateUserInput: UpdateUserInput) {
    const user= await this.userRepository.findOneByOrFail({id});
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    Object.assign(user, updateUserInput);
    return await this.userRepository.save(user);
  }

  async deleteUser(id: number) {
    const user= await this.userRepository.delete(id);
    return user.affected === 1;
  }
}
