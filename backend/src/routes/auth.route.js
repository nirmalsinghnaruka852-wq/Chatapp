import express from 'express';
import { signIn, logout, signUp ,profileUpdater, checker} from '../controller/auth.control.js';
import authChecker from '../middleware/auth.middleware.js';
const router =express.Router();

router.post('/login', signIn
);
router.post('/signup',signUp
);
router.get('/logout',authChecker,logout
);
router.put('/profile-update',authChecker,profileUpdater
);
router.get('/check',authChecker,checker)



export default router;



