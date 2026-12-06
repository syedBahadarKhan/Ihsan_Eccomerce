import { Request, Response, NextFunction } from 'express';
import { storeDataService } from '../../shared/storeData.service';
import { sendSuccess } from '../../shared/responses';

export class AnalyticController {
  async getDashboardKPIs(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orders = storeDataService.orders;
      const products = storeDataService.products;

      // 1. Total revenue from non-cancelled orders
      const validOrders = orders.filter((o) => o.orderStatus !== 'CANCELLED');
      const totalRevenue = validOrders.reduce((acc, o) => acc + o.totalAmount, 0);

      // 2. Order counts
      const totalOrders = orders.length;
      const pendingOrders = orders.filter((o) => o.orderStatus === 'PENDING' || o.orderStatus === 'CONFIRMED').length;
      const deliveredOrders = orders.filter((o) => o.orderStatus === 'DELIVERED').length;

      // 3. Products metrics
      const totalProducts = products.length;
      const lowStockProducts = products.filter(
        (p) => (p.inventory.quantityEstimated ?? 0) <= 15 || !p.inventory.inStock
      ).length;

      // 4. Unique customers count
      const uniqueCustomers = new Set(orders.map((o) => o.customerDetails.phone)).size;

      // 5. Recent orders for dashboard table
      const recentOrders = [...orders]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5);

      // 6. Order Status Distribution
      const statusDistribution = orders.reduce((acc: Record<string, number>, o) => {
        acc[o.orderStatus] = (acc[o.orderStatus] || 0) + 1;
        return acc;
      }, {});

      // 7. Monthly Revenue Trend (Mock aggregations based on orders)
      const salesTrend = [
        { month: 'Jun', revenue: 14200, orders: 48 },
        { month: 'Jul', revenue: 18500, orders: 62 },
        { month: 'Aug', revenue: 22400, orders: 75 },
        { month: 'Sep', revenue: 26800, orders: 89 },
        { month: 'Oct', revenue: 31200, orders: 104 },
        { month: 'Nov', revenue: totalRevenue, orders: totalOrders },
      ];

      sendSuccess(res, {
        kpis: {
          totalRevenue,
          totalOrders,
          totalProducts,
          totalCustomers: uniqueCustomers,
          pendingOrders,
          deliveredOrders,
          lowStockProducts,
        },
        recentOrders,
        statusDistribution,
        salesTrend,
      }, 'Dashboard analytics fetched successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const analyticController = new AnalyticController();
