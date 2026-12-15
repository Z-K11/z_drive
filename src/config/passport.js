import passport from 'passport';
import { Strategy as localStrategy } from 'passport-local';
import { getUser, getById } from '../scripts/orm.js';
import { verifyHash } from './encryptor.js';

passport.use(
  new localStrategy(async (username, password, done) => {
    try {
      // find the user data using username
      const user = await getUser(username);
      if (!user)
        return done(null, false, { message: 'No user found against username' });
      const passMatch = await verifyHash(password, user.password);
      if (!passMatch)
        return done(null, false, { message: 'Incorrect Password' });
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (userId, done) => {
  try {
    const user = await getById(userId);
    if (!user) return done(null, false, { message: 'User not found' });
    return done(null, user);
  } catch (err) {
    return done(err);
  }
});

export default passport;
