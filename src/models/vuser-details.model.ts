import { DataTypes, Model, Optional, ModelAttributes, Sequelize } from 'sequelize';

// VUserDetails Interface
interface VUserDetailsAttributes {
  id: number;
  name?: string;
  whatsapp_no?: string;
  address?: string;
  city_village?: string;
  pincode?: string;
  district?: string;
  taluk?: string;
  created_at?: Date;
  updated_at?: Date;
  created_by?: number;
  updated_by?: number;
  form_id?: number;
  user_id?: number;
}

interface VUserDetailsCreationAttributes extends Optional<VUserDetailsAttributes, 'id'> {}

// MariaDB VUserDetails Model
export class VUserDetails extends Model<VUserDetailsAttributes, VUserDetailsCreationAttributes> implements VUserDetailsAttributes {
  public id!: number;
  public name?: string;
  public whatsapp_no?: string;
  public address?: string;
  public city_village?: string;
  public pincode?: string;
  public district?: string;
  public taluk?: string;
  public created_at?: Date;
  public updated_at?: Date;
  public created_by?: number;
  public updated_by?: number;
  public form_id?: number;
  public user_id?: number;
}

// VUserDetails Model Schema Definition
const vUserDetailsModelSchema: ModelAttributes<VUserDetails, VUserDetailsAttributes> = {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  whatsapp_no: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  city_village: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  pincode: {
    type: DataTypes.STRING(10),
    allowNull: true,
  },
  district: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  taluk: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  updated_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  created_by: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  updated_by: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  form_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
};

// Initialize VUserDetails Model Function
export const initVUserDetailsModel = (sequelize: Sequelize): typeof VUserDetails => {
  VUserDetails.init(vUserDetailsModelSchema, {
    sequelize,
    tableName: 'v_user_details',
    timestamps: false,
    freezeTableName: true,
  });

  console.log('✓ VUserDetails model initialized');
  return VUserDetails;
};

export default VUserDetails;
