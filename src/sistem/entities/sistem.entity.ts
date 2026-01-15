import { IntegerDataTypeConstructor } from 'sequelize';
import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({ tableName: 'users', timestamps: false })
export class Item extends Model {
  @Column({
    allowNull: false,
    unique: true,
    type: DataType.STRING,
  })
  declare id: string;

  @Column({
    allowNull: false,
    type: DataType.STRING,
  })
  declare name: string;

  @Column({
    allowNull: false,
    type: DataType.STRING,
  })
  declare type: string;
  @Column({
    allowNull: false,
    type: DataType.NUMBER,
  })
  declare quantity: number;
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare pricePerUnit: string;
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare hasImage: string;
}
