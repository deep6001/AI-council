import jwt from 'jsonwebtoken'

// AUTH MIDDLEWARE
export const authenticateToken = (req, res, next) => {
  const authHeader = req.cookies.token;
  const token = authHeader
  console.log('token',token)

  if (token == null) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    
    next();
  });
};