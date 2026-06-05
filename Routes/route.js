import express from 'express';
import {SaveControl} from '../controller/saveControl.js';
import {GateUser} from '../controller/getUsers.js';
import {LoginControl} from '../controller/loginControl.js';
import {authMiddleware} from '../middlewares/authMiddleware.js';
import {ProfileControl} from '../controller/profile.js';
import {getBookTokens} from '../controller/booktokenController.js';
import { authorizeRoles } from '../middlewares/authorizeRoles.js';
import { AdminProfile } from '../controller/adminProfile.js';
import { StaffProfile } from '../controller/staffProfile.js';

const useRouter = express.Router();

useRouter.post('/add', SaveControl);
useRouter.get('/getusers', GateUser);
useRouter.post('/booktokens', getBookTokens);
useRouter.post('/login', LoginControl);
useRouter.get('/protected', authMiddleware, ProfileControl);
useRouter.get('/admin/profile', authMiddleware, authorizeRoles('admin'), AdminProfile);
useRouter.get('/staff/profile', authMiddleware, authorizeRoles('staff'), StaffProfile);
export default useRouter;