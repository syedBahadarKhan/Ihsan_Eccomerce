import { Request, Response, NextFunction } from 'express';
import { followingService } from './following.service';
import { sendSuccess } from '../../shared/responses';
import { UnauthorizedError } from '../../shared/errors';

export class FollowingController {
  async getOverview(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new UnauthorizedError('Authentication required');
      }

      const data = await followingService.getFollowingOverview(userId);
      sendSuccess(res, data, 'Following feed retrieved successfully');
    } catch (err) {
      next(err);
    }
  }

  async follow(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new UnauthorizedError('Authentication required');
      }

      const { entityId } = req.body;
      const result = await followingService.followCategory(userId, entityId);
      sendSuccess(res, result, 'Category followed successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async unfollow(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new UnauthorizedError('Authentication required');
      }

      const { entityId } = req.params;
      const result = await followingService.unfollowCategory(userId, entityId);
      sendSuccess(res, result, 'Category unfollowed successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const followingController = new FollowingController();
