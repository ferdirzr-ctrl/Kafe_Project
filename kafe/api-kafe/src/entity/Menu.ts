import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
@Entity()
export class Menu {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ type: "varchar" }) nama!: string;
  @Column({ type: "varchar" }) kategori!: string;
  @Column({ type: "int" }) harga!: number;
  @Column({ type: "int", default: 0 }) stok!: number;
}
