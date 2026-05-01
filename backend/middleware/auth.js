const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  // the token comes in the Authorization header as "Bearer <token>"
  // split on the space and take the second part
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    // verify checks the signature and that the token hasn't expired
    // if it's valid, decoded contains whatever we put in when we signed it (the user id)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
    req.user = decoded; // attach user info to the request so the route can use it
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = authMiddleware;
