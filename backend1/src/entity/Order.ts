// Order.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "./User";

@Entity('orders')
export class Order {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, user => user.id)
    user: User;

    @Column()
    orderDate: Date;

    @Column("decimal", { precision: 10, scale: 2 })
    totalPrice: number;

    @Column()
    status: string;
}
