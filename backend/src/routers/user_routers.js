import { Router } from 'express';
import { getUsers, createUser } from '../controlers/user_controlers.js';

const router = Router();

router.get('/', getUsers);
router.post('/', createUser);

export default router;