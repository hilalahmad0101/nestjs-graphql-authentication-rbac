import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from '../auth.service';
import { Injectable } from '@nestjs/common';


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){

  constructor(private authService:AuthService) {
    super({
      jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey:"hilalahmadkhanisafullstakcdeveloper",
      ignoreExpiration:false
    });
  }

  validate(payload:any){
    const {userId} =payload;
    const user=this.authService.validateJwtUser(userId);
    return user;
  }
}