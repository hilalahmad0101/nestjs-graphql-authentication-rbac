import { hash } from 'argon2';

export const hashPassword = async (password:string):Promise<string> => {
  return await hash(password);
}