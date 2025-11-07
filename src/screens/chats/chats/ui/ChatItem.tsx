import dayjs from 'dayjs';
import React, { memo } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
import { useAppStore } from 'shared/store';
import { colors } from 'shared/styles/colors';
import { Counter } from 'shared/ui/Counter';
import { Text } from 'shared/ui/Text';
import { ChatAvatar } from './ChatAvatar';

type Props = {
  avatar: string | null;
  name: string;
  message: string;
  delivery_product: string | null;
  onPress: () => void;
  date: string;
  sender: number;
  style?: ViewStyle;
  unread_message: number;
};

export const ChatItem = memo((props: Props) => {
  const {
    avatar,
    name,
    message,
    delivery_product,
    date,
    style,
    unread_message,
    onPress,
  } = props;
  const { width } = useWindowDimensions();
  const { theme_value } = useAppStore();

  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <ChatAvatar url={avatar ?? null} delivery_show={!!delivery_product} />
      <View style={styles.viewRight}>
        <View style={styles.viewTop}>
          <Text
            variant="medium"
            numberOfLines={1}
            style={{ width: width - 184 }}
          >
            {name}
          </Text>
          <Text style={{ color: colors[theme_value].textSecondary }}>
            {dayjs(date).fromNow()}
          </Text>
        </View>
        <View style={styles.viewCenter}>
          <Text
            numberOfLines={1}
            style={{
              width: unread_message ? width - 120 : undefined,
              color: colors[theme_value].textSecondary,
            }}
          >
            {message}
          </Text>
          {unread_message > 0 ? <Counter value={unread_message} /> : null}
        </View>
        {delivery_product ? (
          <Text
            numberOfLines={1}
            style={{ color: colors[theme_value].textSecondary3 }}
          >
            {delivery_product}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  viewRight: {
    gap: 6,
    flex: 1,
  },
  viewTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  viewCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flex: 1,
  },
});
