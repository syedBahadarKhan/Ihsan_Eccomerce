import { Request, Response, NextFunction } from 'express';
import { productRequestService } from './productRequest.service';
import { sendSuccess } from '../../shared/responses';

export class ProductRequestController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const receipt = await productRequestService.createRequest(req.body);
      sendSuccess(res, receipt, 'Product request submitted successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const status = typeof req.query.status === 'string' ? req.query.status : undefined;
      const search = typeof req.query.search === 'string' ? req.query.search : undefined;
      const items = await productRequestService.listRequests({ status, search });
      sendSuccess(res, items, 'Product requests retrieved successfully');
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { status, adminNotes } = req.body;
      const updated = await productRequestService.updateRequest(id, { status, adminNotes });
      sendSuccess(res, updated, 'Product request updated successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const productRequestController = new ProductRequestController();
