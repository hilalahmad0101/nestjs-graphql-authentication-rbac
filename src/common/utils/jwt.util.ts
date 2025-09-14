import { User } from '../../entities/user.entity';
import { JwtService } from '@nestjs/jwt';

const jwtService = new JwtService({});
export const generateAccessToken=(user:User)=>{
  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
    role: user.role,
  }

  return jwtService.sign(payload,{
    expiresIn: '1d',
    secret:"hilalahmadkhanisafullstakcdeveloper"
  });
}