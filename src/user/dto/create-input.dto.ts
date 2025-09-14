import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
} from 'class-validator';

@InputType()
export class CreateUserInput{
  @Field()
  @IsString()
  @IsNotEmpty()
  name: string;

  @Field()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @Field()
  username: string;

  @Field()
  @IsNotEmpty()
  password:string;
}