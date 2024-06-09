import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany, ManyToOne, ManyToMany, JoinTable } from "typeorm";
import { User } from "./User";

@Entity('credit_cards')
export class CreditCard {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  cardNumber: string;

  @Column()
  cardHolderName: string;

  @Column()
  expiryDate: string;

  @Column()
  cvv: string;

  @ManyToOne(() => User, user => user.creditCards)
  user: User;
}