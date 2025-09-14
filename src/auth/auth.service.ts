import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserInput } from '../user/dto/create-input.dto';
import { hashPassword } from '../common/utils/password.util';
import { Role } from '../enums/role.enum';
import { SignInInput } from './dto/sign-in.input';
import { verify } from 'argon2';
import { generateAccessToken } from '../common/utils/jwt.util';
import { AuthPayload } from './entities/auth-payload.entity';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ){}


  async registerUser(input: CreateUserInput):Promise<User> {
    const password:string = await hashPassword(input.password);

    const newUser:User = this.userRepository.create({
      ...input,
      password,
      role: Role.USER,
    });

    // Save the new user to the database
    return await this.userRepository.save(newUser);
  }


  async signIn(input: SignInInput): Promise<AuthPayload> {
    const user= await this.userRepository.findOneByOrFail({email:input.email})
    if(!user){
      throw new UnauthorizedException('Invalid email or password');
    }

    const verifyPassword=await verify(user.password,input.password);
    if(!verifyPassword){
      throw new UnauthorizedException('Invalid email or password');
    }

    const token=generateAccessToken(user);
    return {
      userId:user.id,
      role:user.role,
      accessToken:token,
    };
  }

  async validateJwtUser(userId:number) {
    const user= await this.userRepository.findOneByOrFail({id:userId});
    if(!user){
      throw new UnauthorizedException('Invalid token')
    }
    return user;
  }
}
