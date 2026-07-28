import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_EXPIRES_IN = '15m';
const JWT_REFRESH_EXPIRES_IN = '7d';

// Sign a JWT access token
export const signAccessToken = (userId: number, email: string): string => {
  return jwt.sign({ userId, email, type: 'access' }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

// Sign a JWT refresh token
export const signRefreshToken = (userId: number, email: string): string => {
  return jwt.sign({ userId, email, type: 'refresh' }, JWT_SECRET, {
    expiresIn: JWT_REFRESH_EXPIRES_IN,
  });
};

// Verify a JWT access token
export const verifyAccessToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: number;
      email: string;
      type: 'access';
    };
    if (decoded.type !== 'access') {
      throw new Error('Invalid or expired access token');
    }
    return decoded;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

// Verify a JWT refresh token
export const verifyRefreshToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: number;
      email: string;
      type: 'refresh';
    };
    if (decoded.type !== 'refresh') {
      throw new Error('Invalid or expired refresh token');
    }
    return decoded;
  } catch (error) {
    throw new Error('Invalid or expired refresh token');
  }
};
