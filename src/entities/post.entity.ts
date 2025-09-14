import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Tag } from './tag.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';


@ObjectType()
@Entity('posts')
export class Post {

  @Field(()=>Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  title: string;

  @Field()
  @Column()
  description: string;

  @Field(()=>User)
  @ManyToOne(type => User,(user)=>user.posts,{onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

  @Field(()=>[Tag])
  @ManyToMany(type=>Tag, (tag)=>tag.posts,{onDelete: 'CASCADE' })
  @JoinColumn()
  tags: Tag[];


}