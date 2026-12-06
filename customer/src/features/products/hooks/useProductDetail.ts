import { useQuery } from '@tanstack/react-query';
import { productService } from '../services/productService';

export function useProductDetail(productIdOrSlug: string | undefined) {
  return useQuery({
    queryKey: ['product', productIdOrSlug],
    queryFn: () => {
      if (!productIdOrSlug) throw new Error('Product identifier is required');
      return productService.getProduct(productIdOrSlug);
    },
    enabled: Boolean(productIdOrSlug),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useRelatedProducts(productIdOrSlug: string | undefined) {
  return useQuery({
    queryKey: ['related-products', productIdOrSlug],
    queryFn: () => {
      if (!productIdOrSlug) return [];
      return productService.getRelatedProducts(productIdOrSlug);
    },
    enabled: Boolean(productIdOrSlug),
    staleTime: 1000 * 60 * 5,
  });
}
