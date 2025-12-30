import { Request, Response, NextFunction } from 'express';

// Example authentication middleware
export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json({
        status: 'error',
        message: 'Authentication required'
      });
      return;
    }

    // TODO: Implement JWT verification
    // const token = authHeader.split(' ')[1];
    // verify token and attach user to request

    next();
  } catch (error) {
    next(error);
  }
};

// Example authorization middleware
export const authorize = (..._roles: string[]) => {
  return (_req: Request, _res: Response, next: NextFunction): void => {
    // TODO: Check user role from decoded token
    // if (!roles.includes(user.role)) {
    //   return res.status(403).json({ message: 'Forbidden' });
    // }
    next();
  };
};
