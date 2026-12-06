import { Request, Response, NextFunction } from 'express';
import { storeDataService, CategoryItem } from '../../shared/storeData.service';
import { sendSuccess } from '../../shared/responses';
import { NotFoundError, BadRequestError } from '../../shared/errors';

export class CategoryController {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const activeOnly = req.query.active === 'true';
      let list = [...storeDataService.categories];

      if (activeOnly) {
        list = list.filter((c) => c.isActive);
      }

      list.sort((a, b) => a.displayOrder - b.displayOrder);
      sendSuccess(res, list, 'Categories fetched successfully');
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const cat = storeDataService.categories.find(
        (c) => c.id === id || c.slug.toLowerCase() === id.toLowerCase()
      );

      if (!cat) {
        throw new NotFoundError(`Category not found with identifier '${id}'`);
      }

      sendSuccess(res, cat, 'Category details retrieved');
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, slug, description, image, isActive, displayOrder } = req.body;

      if (!name?.en || !name?.ar || !slug) {
        throw new BadRequestError('Arabic name, English name, and slug are required');
      }

      const newCategory: CategoryItem = {
        id: `cat-${slug.toLowerCase()}`,
        slug: slug.toLowerCase(),
        name,
        description,
        image: image || '/cat_smart.jpg',
        isActive: isActive !== undefined ? Boolean(isActive) : true,
        displayOrder: displayOrder || storeDataService.categories.length + 1,
        productCount: 0,
        createdAt: new Date().toISOString(),
      };

      storeDataService.categories.push(newCategory);
      sendSuccess(res, newCategory, 'Category created successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const index = storeDataService.categories.findIndex((c) => c.id === id || c.slug === id);

      if (index === -1) {
        throw new NotFoundError(`Category not found with ID '${id}'`);
      }

      const existing = storeDataService.categories[index];
      const updated: CategoryItem = {
        ...existing,
        ...req.body,
        name: {
          ...existing.name,
          ...(req.body.name || {}),
        },
        description: req.body.description ? {
          ...existing.description,
          ...req.body.description,
        } : existing.description,
      };

      storeDataService.categories[index] = updated;
      sendSuccess(res, updated, 'Category updated successfully');
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const index = storeDataService.categories.findIndex((c) => c.id === id || c.slug === id);

      if (index === -1) {
        throw new NotFoundError(`Category not found with ID '${id}'`);
      }

      storeDataService.categories.splice(index, 1);
      sendSuccess(res, { id }, 'Category deleted successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const categoryController = new CategoryController();
