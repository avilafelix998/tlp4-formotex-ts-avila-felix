import { Model, DataTypes, Optional } from 'sequelize';
import { sequelize } from '../core/database';

type EquipmentStatus = 'Operativo' | 'En Mantenimiento' | 'De Baja' | 'En Stock';

interface EquipmentAttributes {
  id: number;
  serialNumber: string;
  type: string;
  brand: string;
  model: string;
  status: EquipmentStatus;
  location: string;
  purchaseDate?: Date;
  userId: number;
}

interface EquipmentCreationAttributes extends Optional<EquipmentAttributes, 'id'> {}

class Equipment extends Model<EquipmentAttributes, EquipmentCreationAttributes> implements EquipmentAttributes {
  public id!: number;
  public serialNumber!: string;
  public type!: string;
  public brand!: string;
  public model!: string;
  public status!: EquipmentStatus;
  public location!: string;
  public purchaseDate?: Date;
  public userId!: number;

}

Equipment.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    serialNumber: {
      type: new DataTypes.STRING(128),
      allowNull: false,
      unique: true,
    },
    type: {
      type: new DataTypes.STRING(128),
      allowNull: false,
    },
    brand: {
      type: new DataTypes.STRING(128),
      allowNull: false,
    },
    model: {
      type: new DataTypes.STRING(128),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('Operativo', 'En Mantenimiento', 'De Baja', 'En Stock'),
      allowNull: false,
      defaultValue: 'En Stock',
    },
    location: {
      type: new DataTypes.STRING(255),
      allowNull: false,
    },
    purchaseDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    },
  },
  {
    tableName: 'equipments',
    sequelize,
  }
);

export default Equipment;