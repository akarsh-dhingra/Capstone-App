import { View, Text, ScrollView, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '@/components/shared/ScreenWrapper';
import { AppImage } from '@/components/shared/AppImage';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useWardrobeStore } from '@/store/wardrobeStore';
import { useToastStore } from '@/components/ui/Toast';

export function ClothingDetailScreen() {
  const route = useRoute<RouteProp<{ params: { id: string } }>>();
  const navigation = useNavigation<NativeStackNavigationProp<Record<string, object | undefined>>>();
  const { id } = route.params;
  const item = useWardrobeStore((s) => s.items.find((i) => i.id === id));
  const { removeItem, incrementWearCount } = useWardrobeStore();
  const showToast = useToastStore((s) => s.show);

  if (!item) {
    return <ScreenWrapper error="Item not found" onRetry={() => navigation.goBack()} />;
  }

  const handleDelete = () => {
    Alert.alert('Delete Item', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          removeItem(id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScreenWrapper>
      <ScrollView className="flex-1">
        <AppImage source={{ uri: item.imageUrl }} className="w-full h-96" contentFit="cover" />
        <View className="px-4 py-6">
          <Text className="text-text-primary font-display text-2xl mb-1">{item.name}</Text>
          <Text className="text-text-secondary font-body text-base mb-4">{item.brand}</Text>
          <View className="flex-row flex-wrap gap-2 mb-6">
            <Badge label={item.category} variant="accent" />
            <Badge label={item.color} />
            <Badge label={item.pattern} />
            <Badge label={item.season} />
          </View>
          <Text className="text-text-tertiary font-mono text-xs mb-6">
            Worn {item.wearCount} times{item.lastWorn ? ` · Last worn ${item.lastWorn}` : ''}
          </Text>
          <Button label="Create Outfit" onPress={() => navigation.navigate('OutfitBuilder')} className="mb-3" />
          <Button
            variant="secondary"
            label="Wear Today"
            onPress={() => {
              incrementWearCount(id);
              showToast('Logged to wear history', 'success');
            }}
            className="mb-3"
          />
          <Button variant="ghost" label="Delete" onPress={handleDelete} />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}
