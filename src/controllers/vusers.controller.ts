import { Request, Response, NextFunction } from 'express';
import * as vUserService from '../services/vuser.service';

// Get v_users data from last 24 hours
export const getVUsersLast24Hours = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await vUserService.getVUsersLast24Hours();

    res.status(200).json({
      status: 'success',
      count: result.count,
      timestamp: new Date().toISOString(),
      data: result.data
    });
  } catch (error) {
    console.error('Error fetching v_users data:', error);
    next(error);
  }
};

// Get all v_users
export const getAllVUsers = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await vUserService.getAllVUsers();

    res.status(200).json({
      status: 'success',
      count: result.count,
      data: result.data
    });
  } catch (error) {
    console.error('Error fetching all v_users:', error);
    next(error);
  }
};

// Get v_user by ID
export const getVUserById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const user = await vUserService.getVUserById(parseInt(id));

    res.status(200).json({
      status: 'success',
      data: user
    });
  } catch (error) {
    console.error('Error fetching v_user:', error);
    next(error);
  }
};

// Create new v_user
// export const createVUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
//   try {
//     const userData = req.body;
//     const newUser = await vUserService.createVUser(userData);

//     res.status(201).json({
//       status: 'success',
//       message: 'VUser created successfully',
//       data: newUser
//     });
//   } catch (error) {
//     console.error('Error creating v_user:', error);
//     next(error);
//   }
// };

// // Update v_user
// export const updateVUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
//   try {
//     const { id } = req.params;
//     const userData = req.body;
//     const updatedUser = await vUserService.updateVUser(parseInt(id), userData);

//     res.status(200).json({
//       status: 'success',
//       message: 'VUser updated successfully',
//       data: updatedUser
//     });
//   } catch (error) {
//     console.error('Error updating v_user:', error);
//     next(error);
//   }
// };

// // Delete v_user
// export const deleteVUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
//   try {
//     const { id } = req.params;
//     await vUserService.deleteVUser(parseInt(id));

//     res.status(200).json({
//       status: 'success',
//       message: 'VUser deleted successfully'
//     });
//   } catch (error) {
//     console.error('Error deleting v_user:', error);
//     next(error);
//   }
// };

// Search v_users
export const searchVUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const criteria = req.query;
    const result = await vUserService.searchVUsers(criteria);

    res.status(200).json({
      status: 'success',
      count: result.count,
      data: result.data
    });
  } catch (error) {
    console.error('Error searching v_users:', error);
    next(error);
  }
};
