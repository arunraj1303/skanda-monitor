import { DataTypes, Model, Optional, ModelAttributes, InitOptions, Sequelize } from 'sequelize';

// VUser Interface
interface VUserAttributes {
  id: number;
  username: string;
  password: string;
  mobile_number: string;
  email?: string;
  language?: string;
  is_mobile_validated?: boolean;
  otp_created_date?: Date;
  otp_verify_date?: Date;
  otp?: string;
  created_date?: Date;
  is_user?: boolean;
  updated_date?: Date;
  created_by?: number;
  updated_by?: number;
  roles?: string;
  agree_policy?: boolean;
  fcm_token?: string;
}

interface VUserCreationAttributes extends Optional<VUserAttributes, 'id'> {}

// MariaDB VUser Model
export class VUser extends Model<VUserAttributes, VUserCreationAttributes> implements VUserAttributes {
  public id!: number;
  public username!: string;
  public password!: string;
  public mobile_number!: string;
  public email?: string;
  public language?: string;
  public is_mobile_validated?: boolean;
  public otp_created_date?: Date;
  public otp_verify_date?: Date;
  public otp?: string;
  public created_date?: Date;
  public is_user?: boolean;
  public updated_date?: Date;
  public created_by?: number;
  public updated_by?: number;
  public roles?: string;
  public agree_policy?: boolean;
  public fcm_token?: string;
}

// VUser Model Schema Definition
const vUserModelSchema: ModelAttributes<VUser, VUserAttributes> = {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  username: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  mobile_number: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  language: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  is_mobile_validated: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  },
  otp_created_date: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  otp_verify_date: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  otp: {
    type: DataTypes.STRING(10),
    allowNull: true,
  },
  created_date: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  is_user: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  },
  updated_date: {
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
  roles: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  agree_policy: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  },
  fcm_token: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
};

// Function to initialize the model
export const initVUserModel = (sequelize: Sequelize): void => {
  VUser.init(vUserModelSchema, {
    sequelize,
    tableName: 'v_users',
    timestamps: false,
  } as InitOptions<VUser>);
};

export default VUser;
