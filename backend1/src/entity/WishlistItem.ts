// WishlistItem.ts
import { Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { User } from "./User";
import { Product } from "./Product";

@Entity('wishlist_items')
export class WishlistItem {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, user => user.id)
    user: User;

    @ManyToOne(() => Product, product => product.id)
    product: Product;
}
