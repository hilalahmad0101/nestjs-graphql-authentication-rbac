import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { User } from '../entities/user.entity';
import { CreateUserInput } from '../user/dto/create-input.dto';
import { AuthService } from './auth.service';
import { AuthPayload } from './entities/auth-payload.entity';
import { SignInInput } from './dto/sign-in.input';

@Resolver()
export class AuthResolver {

  constructor(private readonly authService: AuthService) {}

  @Mutation(() => User)
  signUp(@Args('input') input: CreateUserInput):Promise<User>{
    return this.authService.registerUser(input);
  }

  @Mutation(()=>AuthPayload)
  signIn(@Args('input') input:SignInInput){
    return this.authService.signIn(input)
  }
}
