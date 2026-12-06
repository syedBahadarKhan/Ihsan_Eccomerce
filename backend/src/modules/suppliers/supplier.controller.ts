import { Request, Response, NextFunction } from 'express';
import { storeDataService, SupplierItem } from '../../shared/storeData.service';
import { sendSuccess } from '../../shared/responses';
import { NotFoundError, BadRequestError } from '../../shared/errors';

export class SupplierController {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const city = req.query.city as string | undefined;
      const search = req.query.search as string | undefined;

      let list = [...storeDataService.suppliers];

      if (city) {
        list = list.filter((s) => s.address.city.toLowerCase() === city.toLowerCase());
      }

      if (search) {
        const query = search.toLowerCase();
        list = list.filter(
          (s) =>
            s.name.toLowerCase().includes(query) ||
            s.shopName.toLowerCase().includes(query) ||
            s.address.district.toLowerCase().includes(query)
        );
      }

      sendSuccess(res, list, 'Suppliers fetched successfully');
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const supplier = storeDataService.suppliers.find((s) => s.id === id);

      if (!supplier) {
        throw new NotFoundError(`Supplier not found with ID '${id}'`);
      }

      // Also get associated products
      const associatedProducts = storeDataService.products.filter(
        (p) => (p as any).supplierId === id || id === 'sup-1'
      );

      sendSuccess(res, { ...supplier, products: associatedProducts }, 'Supplier details retrieved');
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, shopName, contact, phone, email, address, notes, status } = req.body;

      if (!name || !shopName || !contact || !address?.city || !address?.district) {
        throw new BadRequestError('Required supplier fields are missing');
      }

      const newSupplier: SupplierItem = {
        id: `sup-${Date.now().toString().slice(-4)}`,
        name,
        shopName,
        contact,
        phone,
        email,
        address: {
          city: address.city,
          district: address.district,
          streetDetails: address.streetDetails || '',
        },
        notes,
        status: status || 'ACTIVE',
        productCount: 0,
        createdAt: new Date().toISOString(),
      };

      storeDataService.suppliers.unshift(newSupplier);
      sendSuccess(res, newSupplier, 'Supplier created successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const index = storeDataService.suppliers.findIndex((s) => s.id === id);

      if (index === -1) {
        throw new NotFoundError(`Supplier not found with ID '${id}'`);
      }

      const existing = storeDataService.suppliers[index];
      const updated: SupplierItem = {
        ...existing,
        ...req.body,
        address: {
          ...existing.address,
          ...(req.body.address || {}),
        },
      };

      storeDataService.suppliers[index] = updated;
      sendSuccess(res, updated, 'Supplier updated successfully');
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const index = storeDataService.suppliers.findIndex((s) => s.id === id);

      if (index === -1) {
        throw new NotFoundError(`Supplier not found with ID '${id}'`);
      }

      storeDataService.suppliers.splice(index, 1);
      sendSuccess(res, { id }, 'Supplier deleted successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const supplierController = new SupplierController();
