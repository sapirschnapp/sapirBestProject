// Product.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, ManyToMany } from "typeorm";
import { Category } from "./Category";
import { OrderItem } from "./OrderItem";
import { User } from "./User";

@Entity('products')
export class Product {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column("decimal", { precision: 10, scale: 2 })
    price: number;

    @Column()
    stock: number;

    @ManyToOne(() => Category, category => category.id)
    category: Category;

    @Column()
    imageUrl: string;

    @Column()
    color: string;

    @Column("decimal", { precision: 10, scale: 2 })
    weight: number;

    @Column("decimal", { precision: 10, scale: 2 })
    width: number;

    @Column("decimal", { precision: 10, scale: 2 })
    height: number;

    @Column()
    size: string;

    @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
    orderItems: OrderItem[];

    @ManyToMany(() => User, user => user.wishlistProducts)
    users: User[];
}
