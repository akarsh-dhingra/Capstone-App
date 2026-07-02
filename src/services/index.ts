import { mockRequest } from './api';
import { mockClothingItems, mockOutfits, mockProducts, mockSocialPosts, mockUser, mockWeather, mockWardrobeStats, mockChatMessages, mockSellerStats, mockSellerListings, mockSellerOrders, mockWearLogs, mockUsers } from '@/mocks/data';
import type { ChatMessage, ClothingItem, Outfit, Product, SocialPost, User, WardrobeStats, Weather, SellerStats, SellerListing, SellerOrder, WearLog } from '@/types';

export const authService = {
  login: (email: string, _password: string) =>
    mockRequest({ user: { ...mockUser, email }, token: 'mock-jwt-token' }),
  signup: (data: { fullName: string; email: string }) =>
    mockRequest({ user: { ...mockUser, ...data, profileComplete: false }, token: 'mock-jwt-token' }),
  verifyOtp: (_code: string) => mockRequest({ verified: true }),
  forgotPassword: (_email: string) => mockRequest({ sent: true }),
  resetPassword: (_password: string) => mockRequest({ success: true }),
  updateProfile: (data: Partial<User>) => mockRequest({ ...mockUser, ...data }),
};

export const wardrobeService = {
  getItems: () => mockRequest<ClothingItem[]>(mockClothingItems),
  getItem: (id: string) => mockRequest(mockClothingItems.find((i) => i.id === id)!),
  addItem: (item: Omit<ClothingItem, 'id' | 'createdAt' | 'wearCount'>) =>
    mockRequest({ ...item, id: `c${Date.now()}`, createdAt: new Date().toISOString(), wearCount: 0 }),
  updateItem: (id: string, data: Partial<ClothingItem>) =>
    mockRequest({ ...mockClothingItems.find((i) => i.id === id)!, ...data }),
  deleteItem: (id: string) => mockRequest({ id }),
  getStats: () => mockRequest<WardrobeStats>(mockWardrobeStats),
  analyzeImage: () =>
    mockRequest({ category: 'tops' as const, color: 'White', pattern: 'Solid', season: 'summer' as const, brand: 'Detected Brand' }),
};

export const outfitService = {
  getRecommendations: (occasion?: string) =>
    mockRequest<Outfit[]>(
      occasion ? mockOutfits.filter((o) => o.occasion === occasion) : mockOutfits,
    ),
  saveOutfit: (id: string) => mockRequest({ id, saved: true }),
  wearToday: (id: string) => mockRequest({ id, worn: true }),
};

export const marketplaceService = {
  getProducts: () => mockRequest<Product[]>(mockProducts),
  getProduct: (id: string) => mockRequest(mockProducts.find((p) => p.id === id)!),
  getSellerStats: () => mockRequest<SellerStats>(mockSellerStats),
  getSellerListings: () => mockRequest<SellerListing[]>(mockSellerListings),
  getSellerOrders: () => mockRequest<SellerOrder[]>(mockSellerOrders),
  placeOrder: () => mockRequest({ orderId: `ord-${Date.now()}`, success: true }),
};

export const chatService = {
  getMessages: () => mockRequest<ChatMessage[]>(mockChatMessages),
  sendMessage: (content: string) =>
    mockRequest<ChatMessage>({
      id: `m${Date.now()}`,
      role: 'assistant',
      content: `Great question! Based on your wardrobe, I'd suggest pairing your linen shirt with slim chinos for a polished look.`,
      timestamp: new Date().toISOString(),
    }),
};

export const socialService = {
  getFeed: () => mockRequest<SocialPost[]>(mockSocialPosts),
  getUser: (id: string) => mockRequest(mockUsers.find((u) => u.id === id) ?? mockUser),
  toggleLike: (id: string) => mockRequest({ id, liked: true }),
  toggleFollow: (id: string) => mockRequest({ id, following: true }),
};

export const weatherService = {
  getCurrent: () => mockRequest<Weather>(mockWeather),
};

export const activityService = {
  getWearLogs: () => mockRequest<WearLog[]>(mockWearLogs),
};
