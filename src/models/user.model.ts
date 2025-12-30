import { DataTypes, Model, Optional, Sequelize, ModelAttributes, InitOptions } from 'sequelize';
import { getPostgresDB, getMariaDB } from '../config/database';

// User Interface
interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

// Base User Model Class
export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public name!: string;
  public email!: string;
  public password?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// PostgreSQL User Model
export class UserPostgres extends User {}

// MariaDB User Model
export class UserMariaDB extends User {}

// Generic User Model Schema Definition
const userModelSchema: ModelAttributes<User, UserAttributes> = {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
};

// Generic function to initialize user model
const initializeUserModel = (
  ModelClass: typeof User,
  sequelize: Sequelize,
  tableName: string = 'users'
): void => {
  ModelClass.init(userModelSchema, {
    sequelize,
    tableName,
    timestamps: true,
  } as InitOptions<User>);
};

// Initialize PostgreSQL model
const postgresDB = getPostgresDB();
if (postgresDB) {
  initializeUserModel(UserPostgres, postgresDB, 'users');
}

// Initialize MariaDB model
const mariaDB = getMariaDB();
if (mariaDB) {
  initializeUserModel(UserMariaDB, mariaDB, 'users');
}
