import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService, wardrobeService, outfitService, marketplaceService, weatherService, socialService, activityService } from '@/services';
import { useAuthStore } from '@/store/authStore';

export function useWeather() {
  return useQuery({ queryKey: ['weather'], queryFn: () => weatherService.getCurrent() });
}

export function useWardrobeItems() {
  return useQuery({ queryKey: ['wardrobe'], queryFn: () => wardrobeService.getItems() });
}

export function useWardrobeStats() {
  return useQuery({ queryKey: ['wardrobe-stats'], queryFn: () => wardrobeService.getStats() });
}

export function useOutfitRecommendations(occasion?: string) {
  return useQuery({
    queryKey: ['outfits', occasion],
    queryFn: () => outfitService.getRecommendations(occasion),
  });
}

export function useProducts() {
  return useQuery({ queryKey: ['products'], queryFn: () => marketplaceService.getProducts() });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => marketplaceService.getProduct(id),
    enabled: !!id,
  });
}

export function useSocialFeed() {
  return useQuery({ queryKey: ['social-feed'], queryFn: () => socialService.getFeed() });
}

export function useWearLogs() {
  return useQuery({ queryKey: ['wear-logs'], queryFn: () => activityService.getWearLogs() });
}

export function useAuth() {
  const store = useAuthStore();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authService.login(email, password),
    onSuccess: async (data) => {
      await store.login(data.user, data.token);
      queryClient.invalidateQueries();
    },
  });

  const signupMutation = useMutation({
    mutationFn: (data: { fullName: string; email: string; password: string }) =>
      authService.signup(data),
    onSuccess: async (data) => {
      await store.login(data.user, data.token);
    },
  });

  return { ...store, loginMutation, signupMutation };
}

export function useOutfitAI() {
  const saveMutation = useMutation({ mutationFn: (id: string) => outfitService.saveOutfit(id) });
  const wearMutation = useMutation({ mutationFn: (id: string) => outfitService.wearToday(id) });
  return { saveMutation, wearMutation };
}
