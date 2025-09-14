import { InputType, PartialType } from '@nestjs/graphql';
import { CreateUserInput } from './create-input.dto';


@InputType()
export class UpdateUserInput extends  PartialType(CreateUserInput){}