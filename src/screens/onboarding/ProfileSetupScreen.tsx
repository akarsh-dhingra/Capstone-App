import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { KeyboardAwareScroll } from '@/components/shared/KeyboardAwareScroll';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Chip } from '@/components/ui/Chip';
import { ScreenWrapper } from '@/components/shared/ScreenWrapper';
import { STYLE_PREFERENCES, BODY_SHAPES, SKIN_TONES, SIZES } from '@/constants/categories';
import type { StylePreference, BodyShape, SkinTone, Size } from '@/types';
import { hapticLight } from '@/utils/haptics';

interface ProfileSetupScreenProps {
  onComplete: (data: {
    avatarUrl?: string;
    fullName: string;
    stylePreferences: StylePreference[];
    heightCm: number;
    bodyShape: BodyShape;
    topSize: Size;
    bottomSize: Size;
    skinTone: SkinTone;
  }) => void;
}

export function ProfileSetupScreen({ onComplete }: ProfileSetupScreenProps) {
  const [step, setStep] = useState(0);
  const [avatarUrl, setAvatarUrl] = useState<string>();
  const [fullName, setFullName] = useState('');
  const [styles, setStyles] = useState<StylePreference[]>([]);
  const [heightCm, setHeightCm] = useState('178');
  const [useFt, setUseFt] = useState(false);
  const [bodyShape, setBodyShape] = useState<BodyShape>('athletic');
  const [topSize, setTopSize] = useState<Size>('M');
  const [bottomSize, setBottomSize] = useState<Size>('M');
  const [skinTone, setSkinTone] = useState<SkinTone>('medium');

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) setAvatarUrl(result.assets[0].uri);
  };

  const toggleStyle = (s: StylePreference) => {
    setStyles((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const next = () => {
    if (step < 3) setStep(step + 1);
    else
      onComplete({
        avatarUrl,
        fullName,
        stylePreferences: styles,
        heightCm: parseInt(heightCm, 10) || 178,
        bodyShape,
        topSize,
        bottomSize,
        skinTone,
      });
  };

  return (
    <ScreenWrapper className="flex-1">
      <View className="px-6 pt-4">
        <View className="flex-row gap-2 mb-6">
          {[0, 1, 2, 3].map((i) => (
            <View key={i} className={`flex-1 h-1 rounded-full ${i <= step ? 'bg-accent' : 'bg-border'}`} />
          ))}
        </View>
      </View>

      <KeyboardAwareScroll className="px-6">
        {step === 0 && (
          <View className="items-center">
            <Text className="text-text-primary font-display text-2xl mb-2">Profile Photo</Text>
            <Text className="text-text-secondary font-body text-center mb-8">Add a photo so your stylist knows you</Text>
            <Pressable accessibilityLabel="Upload avatar" onPress={pickImage}>
              <Avatar uri={avatarUrl} size="xl" />
            </Pressable>
            <Text className="text-accent font-body mt-4 mb-8">Tap to upload</Text>
            <Input label="Display Name" value={fullName} onChangeText={setFullName} />
          </View>
        )}

        {step === 1 && (
          <View>
            <Text className="text-text-primary font-display text-2xl mb-2">Style Preferences</Text>
            <Text className="text-text-secondary font-body mb-6">Select all that apply</Text>
            <View className="flex-row flex-wrap">
              {STYLE_PREFERENCES.map((s) => (
                <Chip
                  key={s.key}
                  label={s.label}
                  selected={styles.includes(s.key)}
                  onPress={() => toggleStyle(s.key)}
                />
              ))}
            </View>
          </View>
        )}

        {step === 2 && (
          <View>
            <Text className="text-text-primary font-display text-2xl mb-2">Body & Sizing</Text>
            <View className="flex-row items-center gap-4 mb-4">
              <Pressable onPress={() => setUseFt(false)} className={`px-4 py-2 rounded-full border ${!useFt ? 'border-accent bg-accent-soft' : 'border-border'}`}>
                <Text className="text-text-primary font-mono text-sm">cm</Text>
              </Pressable>
              <Pressable onPress={() => setUseFt(true)} className={`px-4 py-2 rounded-full border ${useFt ? 'border-accent bg-accent-soft' : 'border-border'}`}>
                <Text className="text-text-primary font-mono text-sm">ft</Text>
              </Pressable>
            </View>
            <Input label="Height (cm)" value={heightCm} onChangeText={setHeightCm} keyboardType="numeric" />
            <Text className="text-text-secondary font-body mb-3 mt-4">Body Shape</Text>
            <View className="flex-row flex-wrap gap-2 mb-6">
              {BODY_SHAPES.map((b) => (
                <Pressable
                  key={b.key}
                  accessibilityLabel={b.label}
                  onPress={() => {
                    hapticLight();
                    setBodyShape(b.key);
                  }}
                  className={`w-[30%] p-4 rounded-md border items-center ${bodyShape === b.key ? 'border-accent bg-accent-soft' : 'border-border bg-surface'}`}
                >
                  <Text className="text-2xl mb-1">🧍</Text>
                  <Text className="text-text-primary font-mono text-xs">{b.label}</Text>
                </Pressable>
              ))}
            </View>
            <Text className="text-text-secondary font-body mb-2">Top Size</Text>
            <View className="flex-row flex-wrap mb-4">
              {SIZES.map((s) => (
                <Chip key={s} label={s} selected={topSize === s} onPress={() => setTopSize(s)} />
              ))}
            </View>
            <Text className="text-text-secondary font-body mb-2">Bottom Size</Text>
            <View className="flex-row flex-wrap">
              {SIZES.map((s) => (
                <Chip key={s} label={s} selected={bottomSize === s} onPress={() => setBottomSize(s)} />
              ))}
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text className="text-text-primary font-display text-2xl mb-2">Skin Tone</Text>
            <Text className="text-text-secondary font-body mb-8">Helps us recommend flattering colors</Text>
            <View className="flex-row flex-wrap justify-center gap-4">
              {SKIN_TONES.map((t) => (
                <Pressable
                  key={t.key}
                  accessibilityLabel={t.label}
                  onPress={() => {
                    hapticLight();
                    setSkinTone(t.key);
                  }}
                  className={`items-center ${skinTone === t.key ? 'border-2 border-accent rounded-full p-1' : ''}`}
                >
                  <View
                    className="w-14 h-14 rounded-full border border-border"
                    style={{ backgroundColor: t.color }}
                  />
                  <Text className="text-text-secondary font-mono text-xs mt-2">{t.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </KeyboardAwareScroll>

      <View className="px-6 pb-8">
        <Button label={step < 3 ? 'Continue' : 'Complete Setup'} onPress={next} />
      </View>
    </ScreenWrapper>
  );
}
