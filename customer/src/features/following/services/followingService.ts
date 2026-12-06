import { apiClient, CUSTOMER_TOKEN_KEY, CUSTOMER_USER_KEY } from '../../../lib/axios';
import { ProductDetailItem } from '@saudi-ecommerce/shared';
import { CategorySummaryItem } from '../../products/services/productService';

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  role: 'customer';
}

export interface CategoryWithFollowStatus extends CategorySummaryItem {
  isFollowed: boolean;
}

export interface FollowingOverview {
  followedCategoryIds: string[];
  followedCategories: CategoryWithFollowStatus[];
  availableCategories: CategoryWithFollowStatus[];
  latestUpdates: ProductDetailItem[];
  trendingInFollowing: ProductDetailItem[];
  recommendedProducts: ProductDetailItem[];
}

export const followingService = {
  getStoredToken(): string | null {
    return localStorage.getItem(CUSTOMER_TOKEN_KEY);
  },

  getStoredUser(): CustomerUser | null {
    const raw = localStorage.getItem(CUSTOMER_USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as CustomerUser;
    } catch {
      return null;
    }
  },

  saveSession(user: CustomerUser, token: string): void {
    localStorage.setItem(CUSTOMER_TOKEN_KEY, token);
    localStorage.setItem(CUSTOMER_USER_KEY, JSON.stringify(user));
  },

  clearSession(): void {
    localStorage.removeItem(CUSTOMER_TOKEN_KEY);
    localStorage.removeItem(CUSTOMER_USER_KEY);
  },

  async login(email: string, password: string): Promise<{ user: CustomerUser; token: string }> {
    const res = await apiClient.post<{
      success: boolean;
      data: { user: CustomerUser; token: string };
    }>('/users/login', { email, password });
    const data = res.data.data;
    this.saveSession(data.user, data.token);
    return data;
  },

  async register(
    name: string,
    email: string,
    password: string
  ): Promise<{ user: CustomerUser; token: string }> {
    const res = await apiClient.post<{
      success: boolean;
      data: { user: CustomerUser; token: string };
    }>('/users/register', { name, email, password });
    const data = res.data.data;
    this.saveSession(data.user, data.token);
    return data;
  },

  async getOverview(): Promise<FollowingOverview> {
    const res = await apiClient.get<{ success: boolean; data: FollowingOverview }>('/following');
    return res.data.data;
  },

  async followCategory(entityId: string): Promise<void> {
    await apiClient.post('/following', { entityType: 'category', entityId });
  },

  async unfollowCategory(entityId: string): Promise<void> {
    await apiClient.delete(`/following/${encodeURIComponent(entityId)}`);
  },
};
