import { Request, Response, NextFunction } from 'express';
import { storeDataService } from '../../shared/storeData.service';
import { sendSuccess } from '../../shared/responses';
import { NotFoundError, BadRequestError } from '../../shared/errors';
import { ProductDetailItem } from '@saudi-ecommerce/shared';

export class ProductController {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const category = req.query.category as string | undefined;
      const search = req.query.search as string | undefined;
      const featured = req.query.featured === 'true';
      const newArrival = req.query.newArrival === 'true';
      const deals = req.query.deals === 'true';

      let items = [...storeDataService.products];

      if (deals) {
        const now = Date.now();
        items = items.filter((p) => {
          if (p.isActive === false) return false;
          if (typeof p.compareAtPrice !== 'number' || p.compareAtPrice <= p.sellingPrice || p.sellingPrice <= 0) {
            return false;
          }
          const promoEnabled = (p as any).promotionEnabled;
          if (promoEnabled === false) return false;
          const promoEnd = (p as any).promotionEndDate;
          if (promoEnd && new Date(promoEnd).getTime() < now) return false;
          return true;
        });
      }

      if (category) {
        items = items.filter(
          (p) =>
            (p.category.slug && p.category.slug.toLowerCase() === category.toLowerCase()) ||
            p.category.id.toLowerCase() === category.toLowerCase()
        );
      }

      if (featured) {
        items = items.filter((p) => (p as any).isFeatured || p.inventory.badge === 'Sale');
      }

      if (newArrival) {
        items = items.filter((p) => (p as any).isNewArrival || p.inventory.badge === 'New Arrival');
      }

      if (search) {
        const query = search.toLowerCase();
        items = items.filter(
          (p) =>
            p.title.en.toLowerCase().includes(query) ||
            p.title.ar.toLowerCase().includes(query) ||
            p.description.en.toLowerCase().includes(query) ||
            p.description.ar.toLowerCase().includes(query) ||
            (p.sku && p.sku.toLowerCase().includes(query))
        );
      }

      sendSuccess(res, items, 'Products fetched successfully');
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const idOrSlug = req.params.id;
      const normalized = idOrSlug.trim().toLowerCase();
      const product = storeDataService.products.find(
        (p) => p.id.toLowerCase() === normalized || p.slug.toLowerCase() === normalized
      );

      if (!product) {
        throw new NotFoundError(`Product not found with id or slug '${idOrSlug}'`);
      }

      sendSuccess(res, product, 'Product details fetched successfully');
    } catch (err) {
      next(err);
    }
  }

  async getRelated(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const idOrSlug = req.params.id;
      const current = storeDataService.products.find(
        (p) => p.id === idOrSlug || p.slug === idOrSlug
      );
      const currentCategory = current?.category.id;

      const sameCategory = storeDataService.products.filter(
        (p) => p.id !== current?.id && p.category.id === currentCategory
      );
      const others = storeDataService.products.filter(
        (p) => p.id !== current?.id && p.category.id !== currentCategory
      );

      const combined = [...sameCategory, ...others].slice(0, 4);

      const related = combined.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        price: p.sellingPrice,
        compareAtPrice: p.compareAtPrice,
        image: p.images[0]?.url || '/prod_charger.jpg',
        category: p.category.name.en,
        rating: p.rating,
        reviewsCount: p.reviewsCountFormatted,
        badge: p.inventory.badge,
      }));

      sendSuccess(res, related, 'Related products fetched successfully');
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const {
        title,
        description,
        sellingPrice,
        compareAtPrice,
        images,
        category,
        sku,
        inventory,
        specifications,
        features,
        serviceableCities,
        isFeatured,
        isNewArrival,
        promotion,
      } = req.body;

      if (!title?.en || !title?.ar || !sellingPrice || !category?.id) {
        throw new BadRequestError('Product title (ar/en), selling price, and category are required');
      }

      const generatedSlug = title.en
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

      const newProduct: ProductDetailItem = {
        id: `prod-${Date.now().toString().slice(-4)}`,
        slug: generatedSlug || `prod-${Date.now().toString().slice(-4)}`,
        title,
        description: description || { en: '', ar: '' },
        sku: sku || `TECH-${Date.now().toString().slice(-4)}`,
        sellingPrice: Number(sellingPrice),
        compareAtPrice: compareAtPrice ? Number(compareAtPrice) : undefined,
        discountPercentage: compareAtPrice && compareAtPrice > sellingPrice
          ? Math.round(((compareAtPrice - sellingPrice) / compareAtPrice) * 100)
          : undefined,
        images: images?.length ? images : [{ url: '/prod_charger.jpg', isPrimary: true }],
        category,
        rating: 5.0,
        reviewCount: 0,
        reviewsCountFormatted: 'New',
        inventory: inventory || {
          inStock: true,
          quantityEstimated: 20,
          badge: isNewArrival ? 'New Arrival' : 'In Stock',
        },
        serviceableCities: serviceableCities || ['Riyadh', 'Dammam'],
        specifications: specifications || {},
        features: features || { en: [], ar: [] },
        isActive: true,
      };

      (newProduct as any).isFeatured = Boolean(isFeatured);
      (newProduct as any).isNewArrival = Boolean(isNewArrival);
      if (promotion) {
        newProduct.promotion = promotion;
      }

      storeDataService.products.unshift(newProduct);
      sendSuccess(res, newProduct, 'Product created successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const index = storeDataService.products.findIndex((p) => p.id === id || p.slug === id);

      if (index === -1) {
        throw new NotFoundError(`Product not found with ID '${id}'`);
      }

      const existing = storeDataService.products[index];
      const updated: ProductDetailItem = {
        ...existing,
        ...req.body,
        title: { ...existing.title, ...(req.body.title || {}) },
        description: { ...existing.description, ...(req.body.description || {}) },
        inventory: { ...existing.inventory, ...(req.body.inventory || {}) },
      };

      const finalSelling = Number(updated.sellingPrice);
      const finalCompare = updated.compareAtPrice ? Number(updated.compareAtPrice) : undefined;
      if (finalCompare && finalCompare > finalSelling) {
        updated.discountPercentage = Math.round(
          ((finalCompare - finalSelling) / finalCompare) * 100
        );
      } else {
        updated.discountPercentage = undefined;
      }

      storeDataService.products[index] = updated;
      sendSuccess(res, updated, 'Product updated successfully');
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const index = storeDataService.products.findIndex((p) => p.id === id || p.slug === id);

      if (index === -1) {
        throw new NotFoundError(`Product not found with ID '${id}'`);
      }

      storeDataService.products.splice(index, 1);
      sendSuccess(res, { id }, 'Product deleted successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const productController = new ProductController();
