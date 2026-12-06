import { randomInt } from 'crypto';
import {
  ProductRequest,
  IProductRequestDocument,
  ProductRequestStatus,
} from './productRequest.model';
import { BadRequestError, NotFoundError } from '../../shared/errors';

export interface CreateProductRequestInput {
  productName: string;
  productDescription?: string;
  preferredBrand?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  searchQuery?: string;
}

export interface ProductRequestPublicReceipt {
  id: string;
  requestNumber: string;
  productName: string;
  status: ProductRequestStatus;
  createdAt: Date;
}

function normalizeSaudiPhone(rawPhone: string): string {
  const cleaned = rawPhone.replace(/[\s\-()]/g, '');
  if (/^\+9665\d{8}$/.test(cleaned)) return cleaned;
  if (/^9665\d{8}$/.test(cleaned)) return `+${cleaned}`;
  if (/^05\d{8}$/.test(cleaned)) return `+966${cleaned.slice(1)}`;
  if (/^5\d{8}$/.test(cleaned)) return `+966${cleaned}`;
  throw new BadRequestError(
    'Please provide a valid Saudi mobile number (e.g. +966 5X XXX XXXX)'
  );
}

function generateRequestNumber(): string {
  const year = new Date().getFullYear();
  const num = randomInt(100000, 999999);
  return `REQ-${year}-${num}`;
}

export class ProductRequestService {
  async createRequest(input: CreateProductRequestInput): Promise<ProductRequestPublicReceipt> {
    const productName = (input.productName || '').trim();
    const customerName = (input.customerName || '').trim();
    const customerEmail = (input.customerEmail || '').trim().toLowerCase();
    const rawPhone = (input.customerPhone || '').trim();

    if (!productName) {
      throw new BadRequestError('Product name is required');
    }
    if (!customerName) {
      throw new BadRequestError('Customer name is required');
    }
    if (!customerEmail || !/^\S+@\S+\.\S+$/.test(customerEmail)) {
      throw new BadRequestError('A valid email address is required');
    }
    if (!rawPhone) {
      throw new BadRequestError('Phone number is required');
    }

    const normalizedPhone = normalizeSaudiPhone(rawPhone);

    // Prevent accidental duplicate submissions within 60 seconds
    const sixtySecondsAgo = new Date(Date.now() - 60 * 1000);
    const recentDuplicate = await ProductRequest.findOne({
      customerEmail,
      productName,
      createdAt: { $gte: sixtySecondsAgo },
    });

    if (recentDuplicate) {
      return {
        id: recentDuplicate._id.toString(),
        requestNumber: recentDuplicate.requestNumber,
        productName: recentDuplicate.productName,
        status: recentDuplicate.status,
        createdAt: recentDuplicate.createdAt,
      };
    }

    const requestNumber = generateRequestNumber();
    const created = await ProductRequest.create({
      requestNumber,
      productName,
      productDescription: input.productDescription?.trim() || undefined,
      preferredBrand: input.preferredBrand?.trim() || undefined,
      customerName,
      customerEmail,
      customerPhone: normalizedPhone,
      notes: input.notes?.trim() || undefined,
      searchQuery: input.searchQuery?.trim() || undefined,
      status: 'PENDING',
    });

    return {
      id: created._id.toString(),
      requestNumber: created.requestNumber,
      productName: created.productName,
      status: created.status,
      createdAt: created.createdAt,
    };
  }

  async listRequests(filters: {
    status?: string;
    search?: string;
  }): Promise<IProductRequestDocument[]> {
    const query: Record<string, any> = {};

    if (
      filters.status &&
      ['PENDING', 'REVIEWING', 'AVAILABLE', 'UNAVAILABLE', 'COMPLETED'].includes(filters.status)
    ) {
      query.status = filters.status;
    }

    if (filters.search && filters.search.trim()) {
      const safeRegex = new RegExp(
        filters.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        'i'
      );
      query.$or = [
        { requestNumber: safeRegex },
        { productName: safeRegex },
        { preferredBrand: safeRegex },
        { customerName: safeRegex },
        { customerEmail: safeRegex },
      ];
    }

    return ProductRequest.find(query).sort({ createdAt: -1 }).limit(100);
  }

  async updateRequest(
    id: string,
    updates: { status?: ProductRequestStatus; adminNotes?: string }
  ): Promise<IProductRequestDocument> {
    const reqDoc = await ProductRequest.findById(id);
    if (!reqDoc) {
      throw new NotFoundError(`Product request not found with ID '${id}'`);
    }

    if (updates.status) {
      if (
        !['PENDING', 'REVIEWING', 'AVAILABLE', 'UNAVAILABLE', 'COMPLETED'].includes(updates.status)
      ) {
        throw new BadRequestError('Invalid product request status');
      }
      reqDoc.status = updates.status;
    }

    if (updates.adminNotes !== undefined) {
      reqDoc.adminNotes = updates.adminNotes.trim();
    }

    await reqDoc.save();
    return reqDoc;
  }
}

export const productRequestService = new ProductRequestService();
