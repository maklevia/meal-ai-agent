import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
  RelationId,
  UpdateDateColumn,
} from "typeorm";
import { User } from "src/modules/user/entities/User.entity";
import { Product } from "src/modules/product/entities/Product.entity";
import { ChatThread } from "src/modules/chat/entities/ChatThread.entity";
import { ShoppingListItem } from "src/modules/shoppingList/entities/ShoppingListItem.entity";

@Entity("families")
export class Family {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 100 })
  name: string;

  @CreateDateColumn({ type: "timestamptz", default: () => "NOW()" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz", default: () => "NOW()" })
  updatedAt: Date;

  @Column({ type: "uuid", nullable: true, unique: true })
  invitationToken: string | null;

  @OneToMany(() => User, (user) => user.family)
  users: Relation<User[]>;

  @ManyToOne(() => User, { nullable: false, onDelete: "RESTRICT" })
  @JoinColumn()
  owner: Relation<User>;

  @RelationId((family: Family) => family.owner)
  ownerId: number;

  @OneToMany(() => Product, (product) => product.family, {
    cascade: true,
  })
  products: Relation<Product[]>;

  @OneToMany(() => ChatThread, (thread) => thread.family, {
    cascade: true,
  })
  chatThreads: Relation<ChatThread[]>;

  @OneToMany(() => ShoppingListItem, (shoppingList) => shoppingList.family, {
    cascade: true,
  })
  shoppingList: Relation<ShoppingListItem[]>;
}
