import { Router } from 'express';
import * as vusersController from '../controllers/vusers.controller';

const router = Router();

// Get v_users data from last 24 hours
router.get('/last-24-hours', vusersController.getVUsersLast24Hours);

// CRUD operations
router.get('/', vusersController.getAllVUsers);
router.get('/search', vusersController.searchVUsers);
router.get('/:id', vusersController.getVUserById);


export default router;
