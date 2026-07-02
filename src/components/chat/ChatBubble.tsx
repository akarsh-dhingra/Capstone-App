import { View, Text } from 'react-native';
import { Avatar } from '@/components/ui/Avatar';
import type { ChatMessage } from '@/types';
import { OutfitCard } from '@/components/outfits/OutfitCard';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { cn } from '@/utils/helpers';

interface ChatBubbleProps {
  message: ChatMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <View className={cn('mb-3 px-4', isUser ? 'items-end' : 'items-start')}>
      <View className="flex-row items-end gap-2 max-w-[85%]">
        {!isUser && <Avatar size="sm" uri="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" />}
        <View
          className={cn(
            'rounded-lg px-4 py-3',
            isUser ? 'bg-accent-soft border border-accent' : 'bg-surface border border-border',
          )}
        >
          <Text className={cn('font-body text-base', isUser ? 'text-text-primary' : 'text-text-primary')}>
            {message.content}
          </Text>
          {message.outfit && (
            <View className="mt-3">
              <OutfitCard outfit={message.outfit} compact />
            </View>
          )}
          {message.product && (
            <View className="mt-3">
              <ProductCard product={message.product} compact />
            </View>
          )}
          {message.colorPalette && (
            <View className="flex-row gap-2 mt-3">
              {message.colorPalette.map((color) => (
                <View
                  key={color}
                  className="w-8 h-8 rounded-sm border border-border"
                  style={{ backgroundColor: color }}
                />
              ))}
            </View>
          )}
        </View>
      </View>
    </View>
  );
}
