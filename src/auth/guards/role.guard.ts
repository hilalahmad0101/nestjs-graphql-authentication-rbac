import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { Role } from '../../enums/role.enum';
import { ROLES_KEY } from '../../common/decorators/role.decorator';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class RoleGuard implements CanActivate{
  constructor(
    private reflector: Reflector
  ){}

  canActivate(context:ExecutionContext):boolean | Promise<boolean> | Observable<boolean> {
    const requireRoles=this.reflector.getAllAndOverride<Role[]>(ROLES_KEY,[
      context.getHandler(),
      context.getClass(),
    ]);

    if(!requireRoles) return true;

    const ctx=GqlExecutionContext.create(context);
    const user=ctx.getContext().req.user;

    const hasRequiredRoles=requireRoles.some((role)=>user.role===role);
    return hasRequiredRoles;
  }

}