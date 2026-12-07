import { Family } from "src/modules/family/entities/Family.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from "typeorm";

@Entity("shopping_list_items")
export class ShoppingListItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  name: string;

  @Column({ type: "jsonb" })
  details: {
    amount: number;
    units: string;
  };

  @Column({ type: "bool", default: "false" })
  isBought: boolean;

  @CreateDateColumn({ type: "timestamptz", default: () => "NOW()" })
  createdAt: Date;

  @ManyToOne(() => Family, (family) => family.shoppingList, {
    nullable: false,
    onDelete: "CASCADE",
  })
  @JoinColumn()
  family: Relation<Family>;
}
