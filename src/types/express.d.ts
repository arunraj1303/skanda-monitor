// Extend Express Request interface with custom properties
declare namespace Express {
  export interface Request {
    user?: {
      id: string | number;
      email: string;
      role?: string;
    };
  }
}
