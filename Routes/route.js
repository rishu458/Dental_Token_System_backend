import express from 'express';
import {SaveControl} from '../controller/saveControl.js';
import {GateUser} from '../controller/getUsers.js';
import {LoginControl} from '../controller/loginControl.js';
import {authMiddleware} from '../middlewares/authMiddleware.js';
import {validatePassword} from '../middlewares/PasswordCheck.js';
import {ValidateLoging} from '../middlewares/validateLoging.js';
import {ProfileControl} from '../controller/profile.js';
import {getBookTokens} from '../controller/booktokenController.js';
import { authorizeRoles } from '../middlewares/authorizeRoles.js';
import { AdminProfile } from '../controller/adminProfile.js';
import { StaffProfile } from '../controller/staffProfile.js';
import { DoctorProfile } from '../controller/doctorProfile.js';
import { Queue } from '../controller/queueController.js';
import { QueueAuto } from '../controller/queueController.js';
import { SeePosition } from '../controller/seePosition.js';
import {ChangeStatus} from '../controller/change_status.js';


const useRouter = express.Router();

useRouter.post('/add',authMiddleware, authorizeRoles(['admin']), validatePassword, SaveControl);
useRouter.get('/getusers', GateUser);
useRouter.get('/position', SeePosition);
useRouter.get('/queue',authMiddleware, authorizeRoles(['admin','doctor']), Queue);
useRouter.get('/queueauto', QueueAuto);
useRouter.post('/booktokens', getBookTokens);
useRouter.post('/login', ValidateLoging, LoginControl);
useRouter.patch('/change-status',authMiddleware, authorizeRoles('admin'), ChangeStatus);
useRouter.get('/protected', authMiddleware, ProfileControl);
useRouter.get('/admin/profile', authMiddleware, authorizeRoles('admin'), AdminProfile);
useRouter.get('/staff/profile', authMiddleware, authorizeRoles('staff'), StaffProfile);
useRouter.get('/doctor/profile', authMiddleware, authorizeRoles('doctor'), DoctorProfile);
export default useRouter;