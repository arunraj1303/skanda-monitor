import { Sequelize } from 'sequelize';

let postgresSequelize: Sequelize | null = null;
let mariadbSequelize: Sequelize | null = null;

// PostgreSQL connection
const connectPostgreSQL = async (): Promise<Sequelize> => {
  try {
    postgresSequelize = new Sequelize(
      process.env.POSTGRES_DB as string,
      process.env.POSTGRES_USER as string,
      process.env.POSTGRES_PASSWORD as string,
      {
        host: process.env.POSTGRES_HOST,
        port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
        dialect: 'postgres',
        schema: process.env.POSTGRES_SCHEMA,
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: {
          max: 5,
          min: 0,
          acquire: 30000,
          idle: 10000,
        },
      }
    );

    await postgresSequelize.authenticate();
    console.log('✓ PostgreSQL connected successfully');
    console.log(`  Host: ${process.env.POSTGRES_HOST}:${process.env.POSTGRES_PORT}`);
    console.log(`  Database: ${process.env.POSTGRES_DB}`);
    console.log(`  Schema: ${process.env.POSTGRES_SCHEMA}`);
    
    return postgresSequelize;
  } catch (error) {
    console.error('PostgreSQL connection error:', error);
    throw error;
  }
};

// MariaDB connection
const connectMariaDB = async (): Promise<Sequelize> => {
  try {
    mariadbSequelize = new Sequelize(
      process.env.MARIADB_DB as string,
      process.env.MARIADB_USER as string,
      process.env.MARIADB_PASSWORD as string,
      {
        host: process.env.MARIADB_HOST,
        port: parseInt(process.env.MARIADB_PORT || '3306', 10),
        dialect: 'mariadb',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: {
          max: 5,
          min: 0,
          acquire: 60000,
          idle: 10000,
        },
        dialectOptions: {
          timezone: '+00:00',
          connectTimeout: 10000,
        },
      }
    );

    await mariadbSequelize.authenticate();
    console.log('✓ MariaDB connected successfully');
    console.log(`  Host: ${process.env.MARIADB_HOST}:${process.env.MARIADB_PORT}`);
    console.log(`  Database: ${process.env.MARIADB_DB}`);
    
    // Initialize models after connection
    const { initVUserModel } = await import('../models/vuser.model');
    const { initVUserDetailsModel } = await import('../models/vuser-details.model');
    const VUser = (await import('../models/vuser.model')).default;
    const VUserDetails = (await import('../models/vuser-details.model')).default;
    
    // Initialize both models first
    initVUserModel(mariadbSequelize);
    initVUserDetailsModel(mariadbSequelize);
    
    // Setup associations after both models are initialized
    VUser.hasOne(VUserDetails, {
      foreignKey: 'user_id',
      as: 'details'
    });
    
    console.log('✓ VUser and VUserDetails models initialized with associations');
    
    return mariadbSequelize;
  } catch (error) {
    console.error('MariaDB connection error:', error);
    throw error;
  }
};

// Main database connection function - connects to both databases
const connectDatabase = async (): Promise<{ postgres: Sequelize | null; mariadb: Sequelize | null }> => {
  console.log('\nConnecting to databases...\n');
  
  let postgres: Sequelize | null = null;
  let mariadb: Sequelize | null = null;
  
  // Try to connect to PostgreSQL
  try {
    postgres = await connectPostgreSQL();
  } catch (error) {
    console.error('⚠ PostgreSQL connection failed, continuing without it');
  }
  
  // Try to connect to MariaDB
  try {
    mariadb = await connectMariaDB();
  } catch (error) {
    console.error('⚠ MariaDB connection failed, continuing without it');
  }
  
  // Check if at least one database is connected
  if (!postgres && !mariadb) {
    throw new Error('Failed to connect to any database');
  }
  
  console.log('\n✓ Database connections completed\n');
  
  return { postgres, mariadb };
};

// Export sequelize instances
export const getPostgresDB = (): Sequelize | null => postgresSequelize;
export const getMariaDB = (): Sequelize | null => mariadbSequelize;

export default connectDatabase;
