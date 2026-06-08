import express from 'express';
import {signupUser,signinUser} from '../controllers/authController.js';

const router = express.Router();

router.post('/signup', signupUser);
router.post('/login', signinUser);


export default router;