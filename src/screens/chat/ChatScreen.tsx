import { useState, useRef } from 'react';
import { FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { ScreenWrapper } from '@/components/shared/ScreenWrapper';
import { Header } from '@/components/shared/Header';
import { ChatBubble } from '@/components/chat/ChatBubble';
import { ChatInput } from '@/components/chat/ChatInput';
import { SuggestedReplies } from '@/components/chat/SuggestedReplies';
import { TypingIndicator } from '@/components/chat/TypingIndicator';
import { useChatStore } from '@/store/chatStore';

export function ChatScreen() {
  const { messages, isTyping, sendMessage } = useChatStore();
  const [input, setInput] = useState('');
  const listRef = useRef<FlatList>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput('');
    setTimeout(() => listRef.current?.scrollToEnd(), 100);
  };

  return (
    <ScreenWrapper>
      <Header title="AI Stylist" subtitle="Your fashion assistant" />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ChatBubble message={item} />}
          contentContainerClassName="pt-4 pb-2"
          ListFooterComponent={isTyping ? <TypingIndicator /> : null}
          onContentSizeChange={() => listRef.current?.scrollToEnd()}
        />
        <SuggestedReplies onSelect={(text) => { setInput(text); sendMessage(text); }} />
        <ChatInput value={input} onChangeText={setInput} onSend={handleSend} />
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
