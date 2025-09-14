import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';


@ObjectType()
@Entity('profiles')
export class Profile{

  @Field(()=>Int)
  @PrimaryGeneratedColumn()
  id:string;

  @Field()
  @Column()
  bio:string;

  @Field()
  @Column()
  image:string;

  @Field(()=>User)
  @OneToOne(type => User,(user)=>user.profile)
  @JoinColumn()
  user:User;
}