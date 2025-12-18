import express from 'express'
import { getProfile, loginUser, logoutUser, registerUser, updateProfile } from '../controller/auth.controller.js';
import  {authenticateToken}  from '../middleware/auth.middleware.js';
import passport from '../config/passport.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', authenticateToken, getProfile);
router.post('/logout', authenticateToken, logoutUser);
router.put('/profile', authenticateToken, updateProfile);


router.get("/me", (req, res) => {
    
  const token = req.cookies.token;

  console.log('token:-',token);

  if (!token) {
    console.log('No token found');
    return res.status(401).json({ loggedIn: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('decoded:-',decoded)
    return res.json({ loggedIn: true, user: decoded });
  } catch (err) {
    console.log('Token verification failed:', err);
    return res.status(401).json({ loggedIn: false });
  }
});

router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback', 
  passport.authenticate('google', { failureRedirect: '/login' ,session: false }),
  async (req, res) => {
    const user = req.user;

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.redirect("http://localhost:5173/debate");
  });



export default router;