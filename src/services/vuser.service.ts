import { Op } from 'sequelize';
import VUser from '../models/vuser.model';
import VUserDetails from '../models/vuser-details.model';

// Get v_users data from last 24 hours with LEFT JOIN to v_user_details
export const getVUsersLast24Hours = async () => {
  try {
    const twentyFourHoursAgo = new Date();
    twentyFourHoursAgo.setHours(twentyFourHoursAgo.getHours() - 24);

    const users = await VUser.findAll({
      where: {
        created_date: {
          [Op.gte]: twentyFourHoursAgo
        }
      },
      include: [
        {
          model: VUserDetails,
          as: 'details',
          required: false, // LEFT JOIN
          attributes: ['name', 'address', 'city_village', 'taluk', 'district', 'whatsapp_no', 'pincode']
        }
      ],
      order: [['created_date', 'DESC']]
    });

    return {
      count: users.length,
      data: users
    };
  } catch (error) {
    console.error('Error fetching v_users from database:', error);
    throw error;
  }
};

// Get all v_users
export const getAllVUsers = async () => {
  try {
    const users = await VUser.findAll({
      order: [['created_date', 'DESC']]
    });

    return {
      count: users.length,
      data: users
    };
  } catch (error) {
    console.error('Error fetching all v_users:', error);
    throw error;
  }
};

// Get v_user by ID
export const getVUserById = async (id: number) => {
  try {
    const user = await VUser.findByPk(id);
    
    if (!user) {
      throw new Error(`VUser with ID ${id} not found`);
    }

    return user;
  } catch (error) {
    console.error(`Error fetching v_user with ID ${id}:`, error);
    throw error;
  }
};



// Search v_users by criteria
export const searchVUsers = async (criteria: {
  username?: string;
  mobile_number?: string;
  email?: string;
  is_mobile_validated?: string | boolean;
}) => {
  try {
    const whereClause: any = {};

    if (criteria.username) {
      whereClause.username = { [Op.like]: `%${criteria.username}%` };
    }
    if (criteria.mobile_number) {
      whereClause.mobile_number = { [Op.like]: `%${criteria.mobile_number}%` };
    }
    if (criteria.email) {
      whereClause.email = { [Op.like]: `%${criteria.email}%` };
    }
    if (criteria.is_mobile_validated !== undefined) {
      // Convert string to boolean if needed (from query params)
      const validated = typeof criteria.is_mobile_validated === 'string' 
        ? criteria.is_mobile_validated === 'true' 
        : criteria.is_mobile_validated;
      whereClause.is_mobile_validated = validated;
    }

    const users = await VUser.findAll({
      where: whereClause,
      order: [['created_date', 'DESC']]
    });

    return {
      count: users.length,
      data: users
    };
  } catch (error) {
    console.error('Error searching v_users:', error);
    throw error;
  }
};


// // Create new v_user
// export const createVUser = async (userData: {
//   username: string;
//   password: string;
//   mobile_number: string;
//   email?: string;
//   language?: string;
//   roles?: string;
//   agree_policy?: boolean;
//   fcm_token?: string;
// }) => {
//   try {
//     const newUser = await VUser.create({
//       ...userData,
//       created_date: new Date(),
//       is_user: true,
//       is_mobile_validated: false,
//     });

//     return newUser;
//   } catch (error) {
//     console.error('Error creating v_user:', error);
//     throw error;
//   }
// };

// // Update v_user
// export const updateVUser = async (id: number, userData: Partial<{
//   username: string;
//   password: string;
//   mobile_number: string;
//   email: string;
//   language: string;
//   is_mobile_validated: boolean;
//   roles: string;
//   agree_policy: boolean;
//   fcm_token: string;
//   updated_by: number;
// }>) => {
//   try {
//     const user = await VUser.findByPk(id);
    
//     if (!user) {
//       throw new Error(`VUser with ID ${id} not found`);
//     }

//     await user.update({
//       ...userData,
//       updated_date: new Date(),
//     });

//     return user;
//   } catch (error) {
//     console.error(`Error updating v_user with ID ${id}:`, error);
//     throw error;
//   }
// };

// // Delete v_user
// export const deleteVUser = async (id: number) => {
//   try {
//     const user = await VUser.findByPk(id);
    
//     if (!user) {
//       throw new Error(`VUser with ID ${id} not found`);
//     }

//     await user.destroy();
    
//     return { message: 'VUser deleted successfully' };
//   } catch (error) {
//     console.error(`Error deleting v_user with ID ${id}:`, error);
//     throw error;
//   }
// };