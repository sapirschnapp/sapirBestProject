import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
    ManyToMany,
    JoinTable,
    OneToOne,
  } from "typeorm";
  import { Order } from "./Order";
  import { Product } from "./Product";
  import { CreditCard } from "./CreditCard";
  import { Address } from "./Address";
  
  @Entity("users")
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
  
    @Column()
    phone: string;
  
    @OneToMany(() => Order, (order) => order.user, { cascade: true })
    orders: Order[];
  
    @ManyToMany(() => Product, (product) => product.wishlistUsers, { cascade: true })
    @JoinTable({
      name: "wishlist_items",
      joinColumn: {
        name: "userId",
        referencedColumnName: "id",
      },
      inverseJoinColumn: {
        name: "productId",
        referencedColumnName: "id",
      },
    })
    wishlistProducts: Product[];
  
    @OneToMany(() => CreditCard, (creditCard) => creditCard.user, { cascade: true })
    creditCards?: CreditCard[];
  
    @OneToOne(() => Address, (address) => address.user, { cascade: true })
    address?: Address;
  }
  