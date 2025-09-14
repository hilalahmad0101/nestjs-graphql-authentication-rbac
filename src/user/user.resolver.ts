import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { User } from '../entities/user.entity';
import { CreateUserInput } from './dto/create-input.dto';
import { UserService } from './user.service';
import { UpdateUserInput } from './dto/update-input.dto';
import { UseGuards } from '@nestjs/common';
import {GqlAuthGuard} from '../auth/guards/gql-jwt.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/role.decorator';
import { Role } from '../enums/role.enum';
import { RoleGuard } from '../auth/guards/role.guard';
import { Auth } from '../common/decorators/auth.decorator';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @UseGuards(GqlAuthGuard)
  @Query(() => [User], { name: 'users' })
  async users(@Context() context:any): Promise<User[]> {
    console.log(context.req.user);
    return await this.userService.getAllUsers()
  }

  @Mutation(() => User)
  @Auth(Role.USER)
  createUser(@CurrentUser() user:any, @Args('createUserInput') createUserInput: CreateUserInput) {
    return this.userService.createUser(createUserInput);
  }

  @Query(()=>User)
  getUserById(@Args('id') id: number) {
    return this.userService.getUserById(id)
  }


  @Mutation(() => User)
  updateUser(@Args('id',{type:()=>Int}) id:number,@Args('updateUserInput') updateUserInput: UpdateUserInput) {
    return this.userService.updateUser(id,updateUserInput);
  }

  @Mutation(() => Boolean)
  deleteUser(@Args('id',{type:()=>Int}) id:number) {
    console.log(id)
    return this.userService.deleteUser(id);
  }
}
