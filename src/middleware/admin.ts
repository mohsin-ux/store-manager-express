import { NextFunction, Request, Response } from 'express';
import { prisma } from '@/config/prisma.js';

export async function admin(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    res.status(401).json({
      error: 'Unauthorized',
    });
    return;
  }

  const user = await prisma.user.findUnique({
    where: {
      id: req.user.id,
    },
  });

  if (!user?.isAdmin) {
    res.status(403).json({
      error: 'Admin access required',
    });
    return;
  }

  next();
}
