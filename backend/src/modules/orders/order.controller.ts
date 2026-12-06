import { Request, Response, NextFunction } from 'express';
import { storeDataService, OrderItem } from '../../shared/storeData.service';
import { sendSuccess } from '../../shared/responses';
import { NotFoundError, BadRequestError } from '../../shared/errors';
import { OrderStatus } from '@saudi-ecommerce/shared';

export class OrderController {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const status = req.query.status as OrderStatus | undefined;
      const city = req.query.city as string | undefined;
      const search = req.query.search as string | undefined;

      let list = [...storeDataService.orders];

      if (status) {
        list = list.filter((o) => o.orderStatus === status);
      }

      if (city) {
        list = list.filter((o) => o.shippingAddress.city.toLowerCase() === city.toLowerCase());
      }

      if (search) {
        const query = search.toLowerCase();
        list = list.filter(
          (o) =>
            o.orderNumber.toLowerCase().includes(query) ||
            o.customerDetails.fullName.toLowerCase().includes(query) ||
            o.customerDetails.phone.includes(query)
        );
      }

      // Latest orders first
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      sendSuccess(res, list, 'Orders fetched successfully');
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const order = storeDataService.orders.find(
        (o) => o.id === id || o.orderNumber.toLowerCase() === id.toLowerCase()
      );

      if (!order) {
        throw new NotFoundError(`Order not found with identifier '${id}'`);
      }

      sendSuccess(res, order, 'Order details retrieved');
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { customerDetails, shippingAddress, items, paymentMethod, notes } = req.body;

      if (!customerDetails?.fullName || !customerDetails?.phone || !shippingAddress?.city || !items?.length) {
        throw new BadRequestError('Required order fields are missing');
      }

      const subtotal = items.reduce(
        (acc: number, item: any) => acc + (item.unitPrice || 0) * (item.quantity || 1),
        0
      );
      const shippingFee = subtotal >= storeDataService.settings.freeShippingThreshold ? 0 : 25;
      const totalAmount = subtotal + shippingFee;

      const newOrder: OrderItem = {
        id: `ord-${Date.now().toString().slice(-4)}`,
        orderNumber: `SA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        customerDetails,
        shippingAddress,
        items,
        subtotal,
        shippingFee,
        discount: 0,
        totalAmount,
        orderStatus: 'PENDING',
        paymentMethod: paymentMethod || 'COD',
        paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PAID',
        notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      storeDataService.orders.unshift(newOrder);
      sendSuccess(res, newOrder, 'Order created successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async updateStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { orderStatus, notes } = req.body;

      const index = storeDataService.orders.findIndex((o) => o.id === id);
      if (index === -1) {
        throw new NotFoundError(`Order not found with ID '${id}'`);
      }

      const existing = storeDataService.orders[index];
      const updated: OrderItem = {
        ...existing,
        orderStatus: orderStatus || existing.orderStatus,
        notes: notes !== undefined ? notes : existing.notes,
        updatedAt: new Date().toISOString(),
      };

      storeDataService.orders[index] = updated;
      sendSuccess(res, updated, `Order status updated to '${updated.orderStatus}'`);
    } catch (err) {
      next(err);
    }
  }
}

export const orderController = new OrderController();
