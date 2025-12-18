import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/auth.model.js';
import passport from 'passport';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();



export default passport.use(

  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user exists
        console.log(profile)
        let user = await User.findOne({ googleId: profile.id });

        if (!user) {
          // Create user
          user = await User.create({
            googleId: profile.id,
            username: profile.displayName,
            email: profile.emails[0].value,
            avatar: profile.photos[0].value
          });

        //    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        //         expiresIn: "7d",
        // });

          // res.cookie('token', token, {
          //     httpOnly: true,
          //     secure: process.env.NODE_ENV === 'production',
          //     sameSite: 'Strict',
          //     maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
          //   });
          
          console.log(user)
        }


        return done(null, user);
      } catch (err) {
        return done(err, false);
      }
    }
  )
);