/**
 * Main API Route Aggregator
 */
import { Router } from 'express';
import { authRoutes } from '../modules/auth/auth.routes';
import { userRoutes } from '../modules/users/user.routes';
import { followingRoutes } from '../modules/following/following.routes';
import { searchRoutes } from '../modules/search/search.routes';
import { productRequestRoutes } from '../modules/productRequests/productRequest.routes';
import { productRoutes } from '../modules/products/product.routes';
import { categoryRoutes } from '../modules/categories/category.routes';
import { orderRoutes } from '../modules/orders/order.routes';
import { supplierRoutes } from '../modules/suppliers/supplier.routes';
import { analyticRoutes } from '../modules/analytics/analytic.routes';
import { settingRoutes } from '../modules/settings/setting.routes';
import { uploadRoutes } from '../modules/upload/upload.routes';

const apiRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/users', userRoutes);
apiRouter.use('/following', followingRoutes);
apiRouter.use('/search', searchRoutes);
apiRouter.use('/product-requests', productRequestRoutes);
apiRouter.use('/products', productRoutes);
apiRouter.use('/categories', categoryRoutes);
apiRouter.use('/orders', orderRoutes);
apiRouter.use('/suppliers', supplierRoutes);
apiRouter.use('/analytics', analyticRoutes);
apiRouter.use('/settings', settingRoutes);
apiRouter.use('/upload', uploadRoutes);

export default apiRouter;
