import { applyDecorators, UseGuards } from '@nestjs/common';
import { RoleGuard } from '../../auth/guards/role.guard';
import { GqlAuthGuard } from '../../auth/guards/gql-jwt.guard';


export function Auth(...roles:string[]){
  return applyDecorators(
    UseGuards(GqlAuthGuard,RoleGuard),
  )
}