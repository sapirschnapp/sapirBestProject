import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { User } from "./User";
import { OrderItem } from "./OrderItem";
import { OrderStatus } from "../enums/OrderStatus";

@Entity('orders')
export class Order {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, user => user.orders)
    user: User;

    @OneToMany(() => OrderItem, orderItem => orderItem.order)
    orderItems: OrderItem[];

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
