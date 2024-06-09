// Order.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { User } from "./User";
import { OrderStatus } from '../enums/OrderStatus';
import { OrderItem } from "./OrderItem";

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

    @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
    orderItems: OrderItem[];
}
