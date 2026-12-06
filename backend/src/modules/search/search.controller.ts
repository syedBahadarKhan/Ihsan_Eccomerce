import { Request, Response, NextFunction } from 'express';
import { searchService } from './search.service';
import { sendSuccess } from '../../shared/responses';

export class SearchController {
  async getSuggestions(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const result = searchService.getSuggestions(q);
      sendSuccess(res, result, 'Search suggestions fetched');
    } catch (err) {
      next(err);
    }
  }

  async searchCatalog(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const category = typeof req.query.category === 'string' ? req.query.category : undefined;
      const minPrice =
        req.query.minPrice !== undefined && req.query.minPrice !== ''
          ? Number(req.query.minPrice)
          : undefined;
      const maxPrice =
        req.query.maxPrice !== undefined && req.query.maxPrice !== ''
          ? Number(req.query.maxPrice)
          : undefined;
      const sortParam = typeof req.query.sort === 'string' ? req.query.sort : 'relevance';
      const sort = ['relevance', 'price_asc', 'price_desc', 'newest'].includes(sortParam)
        ? (sortParam as 'relevance' | 'price_asc' | 'price_desc' | 'newest')
        : 'relevance';
      const page = req.query.page ? Number(req.query.page) : 1;
      const limit = req.query.limit ? Number(req.query.limit) : 12;

      const result = searchService.searchCatalog({
        q,
        category,
        minPrice,
        maxPrice,
        sort,
        page,
        limit,
      });

      sendSuccess(res, result, 'Search results fetched');
    } catch (err) {
      next(err);
    }
  }
}

export const searchController = new SearchController();
