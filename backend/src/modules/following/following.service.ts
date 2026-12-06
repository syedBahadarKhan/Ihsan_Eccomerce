import { Following } from './following.model';
import { storeDataService, CategoryItem } from '../../shared/storeData.service';
import { ProductDetailItem } from '@saudi-ecommerce/shared';
import { NotFoundError, BadRequestError } from '../../shared/errors';

export interface CategoryWithFollowStatus extends CategoryItem {
  isFollowed: boolean;
}

export interface FollowingOverviewResult {
  followedCategoryIds: string[];
  followedCategories: CategoryWithFollowStatus[];
  availableCategories: CategoryWithFollowStatus[];
  latestUpdates: ProductDetailItem[];
  trendingInFollowing: ProductDetailItem[];
  recommendedProducts: ProductDetailItem[];
}

export class FollowingService {
  private getActiveCategories(): CategoryItem[] {
    return storeDataService.categories
      .filter((c) => c.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  private resolveCategory(entityIdOrSlug: string): CategoryItem | undefined {
    const normalized = entityIdOrSlug.trim().toLowerCase();
    return this.getActiveCategories().find(
      (c) => c.id.toLowerCase() === normalized || c.slug.toLowerCase() === normalized
    );
  }

  async getFollowingOverview(userId: string): Promise<FollowingOverviewResult> {
    const records = await Following.find({ userId, entityType: 'category' }).sort({ createdAt: -1 });
    const followedSet = new Set(records.map((r) => r.entityId));

    const activeCategories = this.getActiveCategories();
    const availableCategories: CategoryWithFollowStatus[] = activeCategories.map((cat) => ({
      ...cat,
      isFollowed: followedSet.has(cat.id),
    }));

    const followedCategories = availableCategories.filter((cat) => cat.isFollowed);
    const followedCategoryIds = followedCategories.map((cat) => cat.id);
    const followedSlugs = new Set(followedCategories.map((cat) => cat.slug.toLowerCase()));

    const activeProducts = storeDataService.products.filter((p) => p.isActive !== false);

    // Products belonging to followed categories
    const followedProducts = activeProducts.filter(
      (p) =>
        followedSet.has(p.category.id) ||
        (p.category.slug && followedSlugs.has(p.category.slug.toLowerCase()))
    );

    // Latest Updates: recently created or New Arrival products in followed categories
    const latestUpdates = [...followedProducts].sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (dateA !== dateB) return dateB - dateA;
      const newA = a.inventory.badge === 'New Arrival' ? 1 : 0;
      const newB = b.inventory.badge === 'New Arrival' ? 1 : 0;
      return newB - newA;
    });

    // Trending in Your Following: sorted by reviewCount and rating within followed categories
    const trendingInFollowing = [...followedProducts].sort((a, b) => {
      const revDiff = (b.reviewCount || 0) - (a.reviewCount || 0);
      if (revDiff !== 0) return revDiff;
      return (b.rating || 0) - (a.rating || 0);
    });

    // Recommended for Your Interests:
    // If user follows categories, recommend top-rated products from complementary categories or discounted items
    const followedProductIds = new Set(followedProducts.map((p) => p.id));
    const complementary = activeProducts
      .filter((p) => !followedProductIds.has(p.id))
      .sort((a, b) => (b.rating || 0) - (a.rating || 0));

    const recommendedProducts =
      followedCategoryIds.length > 0
        ? complementary.length > 0
          ? complementary
          : [...followedProducts].sort((a, b) => (b.rating || 0) - (a.rating || 0))
        : [];

    return {
      followedCategoryIds,
      followedCategories,
      availableCategories,
      latestUpdates,
      trendingInFollowing,
      recommendedProducts,
    };
  }

  async followCategory(userId: string, entityId: string): Promise<{ followed: boolean; category: CategoryItem }> {
    if (!entityId || !entityId.trim()) {
      throw new BadRequestError('Category identifier is required');
    }

    const category = this.resolveCategory(entityId);
    if (!category) {
      throw new NotFoundError(`Category not found with identifier '${entityId}'`);
    }

    // Prevent duplicate follow records cleanly (idempotent upsert + unique index)
    await Following.findOneAndUpdate(
      { userId, entityType: 'category', entityId: category.id },
      { $setOnInsert: { userId, entityType: 'category', entityId: category.id } },
      { upsert: true, new: true }
    );

    return { followed: true, category };
  }

  async unfollowCategory(userId: string, entityId: string): Promise<{ unfollowed: boolean; entityId: string }> {
    if (!entityId || !entityId.trim()) {
      throw new BadRequestError('Category identifier is required');
    }

    const category = this.resolveCategory(entityId);
    const targetId = category ? category.id : entityId.trim();

    await Following.deleteOne({ userId, entityType: 'category', entityId: targetId });

    return { unfollowed: true, entityId: targetId };
  }
}

export const followingService = new FollowingService();
