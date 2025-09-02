
import { Role } from "src/roles/entities/role.entity";

import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("text", { nullable: false, unique: false })
  email: string;

  @Column("text", { nullable: false })
  password: string;

  @Column("text", { nullable: false })
  phone: string;

  @Column("text", { nullable: false })
  fullName: string;

  @Column("boolean", { nullable: false, default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToMany(() => Role, (role: Role) => role.users, {
    cascade: true,
    eager: true,
  })
  @JoinTable()
  roles: Role[];


  @BeforeInsert()
  checkEmail() {
    this.email = this.email.toLocaleLowerCase().trim();
  }

  @BeforeUpdate()
  checkEmailUpdate() {
    this.checkEmail();
  }
}
