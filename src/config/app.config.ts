interface AppConfig {
  app: {
    name: string;
    version: string;
    apiPrefix: string;
  };
  server: {
    port: number;
    host: string;
    env: string;
  };
  database: {
    type: string;
  };
  security: {
    jwtSecret: string;
    jwtExpire: string;
  };
  cors: {
    origin: string;
    credentials: boolean;
  };
}

const config: AppConfig = {
  app: {
    name: 'Skanda Monitor',
    version: '1.0.0',
    apiPrefix: process.env.API_PREFIX || '/api/v1',
  },
  server: {
    port: parseInt(process.env.PORT || '3000', 10),
    host: process.env.HOST || 'localhost',
    env: process.env.NODE_ENV || 'development',
  },
  database: {
    type: process.env.DATABASE_TYPE || 'mongodb',
  },
  security: {
    jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
    jwtExpire: process.env.JWT_EXPIRE || '7d',
  },
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  },
};

export default config;
