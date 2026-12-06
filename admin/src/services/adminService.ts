import { adminApiClient } from '../lib/axios';
import {
  AdminUser,
  SupplierItem,
  CategoryItem,
  OrderItem,
  DashboardAnalytics,
  StoreSettings,
  ProductDetailItem,
  ProductRequestItem,
} from '../types';

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export const adminService = {
  // Auth APIs
  async login(credentials: { email: string; password: string }): Promise<{ admin: AdminUser; token: string }> {
    const res = await adminApiClient.post<ApiResponse<{ admin: AdminUser; token: string }>>('/auth/login', credentials);
    return res.data.data;
  },

  async getCurrentAdmin(): Promise<AdminUser> {
    const res = await adminApiClient.get<ApiResponse<AdminUser>>('/auth/me');
    return res.data.data;
  },

  async logout(): Promise<void> {
    await adminApiClient.post('/auth/logout');
    localStorage.removeItem('techverse_admin_token');
    localStorage.removeItem('techverse_admin_user');
  },

  // Analytics APIs
  async getDashboardAnalytics(): Promise<DashboardAnalytics> {
    const res = await adminApiClient.get<ApiResponse<DashboardAnalytics>>('/analytics/dashboard');
    return res.data.data;
  },

  // Product APIs
  async getProducts(params?: { category?: string; search?: string }): Promise<ProductDetailItem[]> {
    const res = await adminApiClient.get<ApiResponse<ProductDetailItem[]>>('/products', { params });
    return res.data.data;
  },

  async getProductById(id: string): Promise<ProductDetailItem> {
    const res = await adminApiClient.get<ApiResponse<ProductDetailItem>>(`/products/${encodeURIComponent(id)}`);
    return res.data.data;
  },

  async createProduct(product: Partial<ProductDetailItem>): Promise<ProductDetailItem> {
    const res = await adminApiClient.post<ApiResponse<ProductDetailItem>>('/products', product);
    return res.data.data;
  },

  async updateProduct(id: string, product: Partial<ProductDetailItem>): Promise<ProductDetailItem> {
    const res = await adminApiClient.put<ApiResponse<ProductDetailItem>>(`/products/${encodeURIComponent(id)}`, product);
    return res.data.data;
  },

  async deleteProduct(id: string): Promise<void> {
    await adminApiClient.delete(`/products/${encodeURIComponent(id)}`);
  },

  // Category APIs
  async getCategories(params?: { active?: boolean }): Promise<CategoryItem[]> {
    const res = await adminApiClient.get<ApiResponse<CategoryItem[]>>('/categories', { params });
    return res.data.data;
  },

  async createCategory(category: Partial<CategoryItem>): Promise<CategoryItem> {
    const res = await adminApiClient.post<ApiResponse<CategoryItem>>('/categories', category);
    return res.data.data;
  },

  async updateCategory(id: string, category: Partial<CategoryItem>): Promise<CategoryItem> {
    const res = await adminApiClient.put<ApiResponse<CategoryItem>>(`/categories/${encodeURIComponent(id)}`, category);
    return res.data.data;
  },

  async deleteCategory(id: string): Promise<void> {
    await adminApiClient.delete(`/categories/${encodeURIComponent(id)}`);
  },

  // Supplier APIs
  async getSuppliers(params?: { city?: string; search?: string }): Promise<SupplierItem[]> {
    const res = await adminApiClient.get<ApiResponse<SupplierItem[]>>('/suppliers', { params });
    return res.data.data;
  },

  async getSupplierById(id: string): Promise<SupplierItem & { products?: ProductDetailItem[] }> {
    const res = await adminApiClient.get<ApiResponse<SupplierItem & { products?: ProductDetailItem[] }>>(`/suppliers/${encodeURIComponent(id)}`);
    return res.data.data;
  },

  async createSupplier(supplier: Partial<SupplierItem>): Promise<SupplierItem> {
    const res = await adminApiClient.post<ApiResponse<SupplierItem>>('/suppliers', supplier);
    return res.data.data;
  },

  async updateSupplier(id: string, supplier: Partial<SupplierItem>): Promise<SupplierItem> {
    const res = await adminApiClient.put<ApiResponse<SupplierItem>>(`/suppliers/${encodeURIComponent(id)}`, supplier);
    return res.data.data;
  },

  async deleteSupplier(id: string): Promise<void> {
    await adminApiClient.delete(`/suppliers/${encodeURIComponent(id)}`);
  },

  // Order APIs
  async getOrders(params?: { status?: string; city?: string; search?: string }): Promise<OrderItem[]> {
    const res = await adminApiClient.get<ApiResponse<OrderItem[]>>('/orders', { params });
    return res.data.data;
  },

  async getOrderById(id: string): Promise<OrderItem> {
    const res = await adminApiClient.get<ApiResponse<OrderItem>>(`/orders/${encodeURIComponent(id)}`);
    return res.data.data;
  },

  async updateOrderStatus(id: string, status: string, notes?: string): Promise<OrderItem> {
    const res = await adminApiClient.patch<ApiResponse<OrderItem>>(`/orders/${encodeURIComponent(id)}/status`, {
      orderStatus: status,
      notes,
    });
    return res.data.data;
  },

  // Settings APIs
  async getSettings(): Promise<StoreSettings> {
    const res = await adminApiClient.get<ApiResponse<StoreSettings>>('/settings');
    return res.data.data;
  },

  async updateSettings(settings: Partial<StoreSettings>): Promise<StoreSettings> {
    const res = await adminApiClient.put<ApiResponse<StoreSettings>>('/settings', settings);
    return res.data.data;
  },

  // Image Upload APIs
  async uploadSingleImage(file: File): Promise<{ publicId: string; url: string }> {
    const formData = new FormData();
    formData.append('image', file);
    const res = await adminApiClient.post<ApiResponse<{ publicId: string; url: string }>>(
      '/upload/single',
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );
    return res.data.data;
  },

  async uploadMultipleImages(
    files: File[],
    onProgress?: (percent: number) => void
  ): Promise<Array<{ publicId: string; url: string; isPrimary: boolean }>> {
    const formData = new FormData();
    files.forEach((f) => formData.append('images', f));

    const res = await adminApiClient.post<
      ApiResponse<Array<{ publicId: string; url: string; isPrimary: boolean }>>
    >('/upload/multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total && onProgress) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      },
    });
    return res.data.data;
  },

  async deleteUploadedImage(publicId: string): Promise<void> {
    await adminApiClient.delete(`/upload/${encodeURIComponent(publicId)}`);
  },

  // Product Requests APIs
  async getProductRequests(params?: { status?: string; search?: string }): Promise<ProductRequestItem[]> {
    const res = await adminApiClient.get<ApiResponse<ProductRequestItem[]>>('/product-requests', { params });
    return res.data.data;
  },

  async updateProductRequest(
    id: string,
    payload: { status?: ProductRequestItem['status']; adminNotes?: string }
  ): Promise<ProductRequestItem> {
    const res = await adminApiClient.patch<ApiResponse<ProductRequestItem>>(
      `/product-requests/${encodeURIComponent(id)}`,
      payload
    );
    return res.data.data;
  },
};
