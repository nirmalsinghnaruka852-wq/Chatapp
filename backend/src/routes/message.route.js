import express from 'express'
import authChecker from '../middleware/auth.middleware.js';
import {userList , messageUpload , getMessage} from '../controller/message.control.js'

const router2 = express.Router();

router2.get('/user',authChecker,userList)

router2.get('/:id',authChecker,getMessage)

router2.post('/send/:id',authChecker,messageUpload);

export default router2;