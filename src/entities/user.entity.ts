import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Profile } from './profile.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Post } from './post.entity';
import { Role } from '../enums/role.enum';


@ObjectType()
@Entity('users')
export class User {

  @Field(()=>Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;

  @Field()
  @Column()
  email: string;

  @Field()
  @Column()
  username:string;

  @Field(()=>Role)
  @Column({
    type: 'enum',
    enum: Role,
    default: Role.USER,
  })
  role:string;

  @Column({nullable:true})
  password:string;

  @Field(()=>Profile,{nullable:true})
  @OneToOne(type => Profile,(profile)=>profile.user, { onDelete: 'CASCADE' })
  profile: Profile;

  @Field(()=>[Post])
  @OneToMany(type => Post,(post)=>post.user, { onDelete: 'CASCADE' })
  posts: Post[];

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;
}