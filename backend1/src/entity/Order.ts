// Order.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "./User";
import { OrderStatus } from '../enums/OrderStatus';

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

    @Column({
        type: "enum",
        enum: OrderStatus,
        default: OrderStatus.PENDING
      })
      status: OrderStatus;
}
