import { Request, Response, NextFunction } from 'express';

// Get all users
export const getAllUsers = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    // TODO: Implement database query
    const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ];

    res.status(200).json({
      status: 'success',
      results: users.length,
      data: { users }
    });
  } catch (error) {
    next(error);
  }
};

// Get user by ID
export const getUserById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    
    // TODO: Implement database query
    const user = { id: parseInt(id), name: 'John Doe', email: 'john@example.com' };

    res.status(200).json({
      status: 'success',
      data: { user }
    });
  } catch (error) {
    next(error);
  }
};

// Create new user
export const createUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { name, email } = req.body;

    // TODO: Implement database insertion
    const newUser = { id: Date.now(), name, email };

    res.status(201).json({
      status: 'success',
      data: { user: newUser }
    });
  } catch (error) {
    next(error);
  }
};

// Update user
export const updateUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    // TODO: Implement database update
    const updatedUser = { id: parseInt(id), name, email };

    res.status(200).json({
      status: 'success',
      data: { user: updatedUser }
    });
  } catch (error) {
    next(error);
  }
};

// Delete user
export const deleteUser = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    // TODO: Implement database deletion
    
    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    next(error);
  }
};
