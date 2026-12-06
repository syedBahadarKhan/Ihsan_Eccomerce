/**
 * WISHLIST Controller (Thin HTTP Interface)
 * No direct database access or heavy business logic.
 */
import { Request, Response, NextFunction } from 'express';

export class WishlistController {
  async getAll(_req: Request, res: Response, _next: NextFunction): Promise<void> {
    res.status(200).json({ success: true, data: [] });
  }

  async getById(_req: Request, res: Response, _next: NextFunction): Promise<void> {
    res.status(200).json({ success: true, data: null });
  }
}
export const wishlistController = new WishlistController();
