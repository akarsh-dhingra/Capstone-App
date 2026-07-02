import { ScrollView } from 'react-native';
import { Chip } from '@/components/ui/Chip';

const SUGGESTIONS = [
  'What should I wear today?',
  'Outfit for a date',
  'What matches this shirt?',
  'Trending colors?',
];

interface SuggestedRepliesProps {
  onSelect: (text: string) => void;
}

export function SuggestedReplies({ onSelect }: SuggestedRepliesProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 py-2">
      {SUGGESTIONS.map((text) => (
        <Chip key={text} label={text} onPress={() => onSelect(text)} />
      ))}
    </ScrollView>
  );
}
