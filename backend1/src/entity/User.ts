import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany } from "typeorm";
import { Address } from "./Address";
import { Order } from "./Order";
import { WishlistItem } from "./WishlistItem";

@Entity('users')
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column()
    age: number;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @OneToOne(() => Address)
    @JoinColumn()
    address: Address;

    @OneToMany(() => Order, (order) => order.user)
    orders: Order[];

    @OneToMany(() => WishlistItem, (wishlistItem) => wishlistItem.user)
    wishlistItems: WishlistItem[];
}
