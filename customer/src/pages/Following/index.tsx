import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Clock, Flame, Sparkles, LogOut, AlertCircle, RefreshCw, Heart } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ProductDiscoveryGridSection } from '../../components/today';
import {
  AuthPromptSection,
  FollowedCategoriesBar,
  ManageFollowingSection,
} from '../../components/following';
import {
  followingService,
  CustomerUser,
} from '../../features/following/services/followingService';

export default function FollowingPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [customer, setCustomer] = useState<CustomerUser | null>(() =>
    followingService.getStoredToken() ? followingService.getStoredUser() : null
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [pendingEntityId, setPendingEntityId] = useState<string | null>(null);

  useEffect(() => {
    document.title = `${t('following.pageTitle')} | TechVerse`;
  }, [t]);

  const isAuthenticated = Boolean(customer && followingService.getStoredToken());

  const {
    data: overview,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['following-overview', customer?.id],
    queryFn: () => followingService.getOverview(),
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 2,
    retry: (failureCount, err: any) => {
      if (err?.response?.status === 401) return false;
      return failureCount < 1;
    },
  });

  // If token expired/invalid, clear session and show sign-in prompt
  useEffect(() => {
    if (isError && (error as any)?.response?.status === 401) {
      followingService.clearSession();
      setCustomer(null);
    }
  }, [isError, error]);

  const followMutation = useMutation({
    mutationFn: (entityId: string) => followingService.followCategory(entityId),
    onMutate: (entityId) => setPendingEntityId(entityId),
    onSettled: () => setPendingEntityId(null),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['following-overview'] });
    },
  });

  const unfollowMutation = useMutation({
    mutationFn: (entityId: string) => followingService.unfollowCategory(entityId),
    onMutate: (entityId) => setPendingEntityId(entityId),
    onSettled: () => setPendingEntityId(null),
    onSuccess: (_data, entityId) => {
      if (selectedCategoryId === entityId) {
        setSelectedCategoryId(null);
      }
      queryClient.invalidateQueries({ queryKey: ['following-overview'] });
    },
  });

  const handleSignOut = () => {
    followingService.clearSession();
    setCustomer(null);
    setSelectedCategoryId(null);
    queryClient.removeQueries({ queryKey: ['following-overview'] });
  };

  const { filteredLatest, filteredTrending } = useMemo(() => {
    if (!overview) {
      return { filteredLatest: [], filteredTrending: [] };
    }
    if (!selectedCategoryId) {
      return {
        filteredLatest: overview.latestUpdates,
        filteredTrending: overview.trendingInFollowing,
      };
    }
    const target = selectedCategoryId.toLowerCase();
    return {
      filteredLatest: overview.latestUpdates.filter(
        (p) => p.category.id.toLowerCase() === target
      ),
      filteredTrending: overview.trendingInFollowing.filter(
        (p) => p.category.id.toLowerCase() === target
      ),
    };
  }, [overview, selectedCategoryId]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        {/* 1. Page Header */}
        <section className="bg-white border-b border-brand-gray-200 py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-2">
                <Heart className="w-3.5 h-3.5" />
                <span>TechVerse</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-black tracking-tight">
                {t('following.pageTitle')}
              </h1>
              <p className="text-sm sm:text-base text-brand-gray-600 mt-1.5 max-w-2xl">
                {t('following.pageSubtitle')}
              </p>
            </div>

            {isAuthenticated && customer && (
              <div className="flex items-center gap-3 self-start sm:self-center bg-brand-gray-50 border border-brand-gray-200 rounded-2xl px-4 py-2.5">
                <div className="text-xs">
                  <span className="text-brand-gray-500 block">{t('following.signedInAs')}</span>
                  <span className="font-bold text-brand-black">{customer.name}</span>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-3 py-1.5 rounded-xl border border-brand-gray-300 hover:border-brand-red hover:text-brand-red text-xs font-bold text-brand-black flex items-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t('following.signOutButton')}</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 2. Unauthenticated Sign-In Prompt */}
        {!isAuthenticated ? (
          <AuthPromptSection onAuthenticated={(user) => setCustomer(user)} />
        ) : isLoading ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-28 rounded-2xl border border-brand-gray-200 bg-brand-gray-50 animate-pulse"
                />
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-brand-gray-200 p-4 space-y-3 animate-pulse"
                >
                  <div className="aspect-square bg-brand-gray-100 rounded-xl" />
                  <div className="h-4 bg-brand-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-brand-gray-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          </div>
        ) : isError || !overview ? (
          <div className="max-w-2xl mx-auto px-4 py-20 text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-red-light text-brand-red flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-extrabold text-brand-black mb-2">
              {t('following.errorTitle')}
            </h2>
            <p className="text-sm text-brand-gray-500 mb-6">{t('following.errorDesc')}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t('following.retry')}</span>
            </button>
          </div>
        ) : (
          <>
            {/* 3. Followed Categories Bar */}
            <FollowedCategoriesBar
              followedCategories={overview.followedCategories}
              selectedCategoryId={selectedCategoryId}
              onSelectFilter={setSelectedCategoryId}
              onUnfollow={(id) => unfollowMutation.mutate(id)}
              pendingId={pendingEntityId}
            />

            {/* 4. Empty State when user follows 0 categories */}
            {overview.followedCategories.length === 0 ? (
              <section className="py-12 bg-white">
                <div className="max-w-2xl mx-auto px-4 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-brand-red-light text-brand-red flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black">
                    {t('following.emptyTitle')}
                  </h2>
                  <p className="text-sm text-brand-gray-600 mt-2">{t('following.emptyDesc')}</p>
                </div>
              </section>
            ) : (
              <>
                {/* 5. Latest Updates from Followed Categories */}
                <ProductDiscoveryGridSection
                  title={t('following.latestUpdatesTitle')}
                  subtitle={t('following.latestUpdatesSubtitle')}
                  eyebrow={t('following.pageTitle')}
                  icon={<Clock className="w-3.5 h-3.5" />}
                  products={filteredLatest}
                  backgroundClassName="bg-white"
                />

                {/* 6. Trending in Your Following */}
                <ProductDiscoveryGridSection
                  title={t('following.trendingTitle')}
                  subtitle={t('following.trendingSubtitle')}
                  eyebrow={t('following.pageTitle')}
                  icon={<Flame className="w-3.5 h-3.5" />}
                  products={filteredTrending}
                  backgroundClassName="bg-brand-gray-50 border-y border-brand-gray-200"
                />

                {/* 7. Recommended for Your Interests */}
                {overview.recommendedProducts.length > 0 && (
                  <ProductDiscoveryGridSection
                    title={t('following.recommendedTitle')}
                    subtitle={t('following.recommendedSubtitle')}
                    eyebrow={t('badges.topRated')}
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                    products={overview.recommendedProducts}
                    backgroundClassName="bg-white"
                  />
                )}
              </>
            )}

            {/* 8. Manage Following */}
            <ManageFollowingSection
              categories={overview.availableCategories}
              onFollow={(id) => followMutation.mutate(id)}
              onUnfollow={(id) => unfollowMutation.mutate(id)}
              pendingId={pendingEntityId}
            />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
