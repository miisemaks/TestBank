import React, { memo, useCallback } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Earth, Layers, Support } from 'shared/icons';
import { TransferCart } from 'shared/icons/TransferCart';
import { useAppStore } from 'shared/store';
import { colors } from 'shared/styles/colors';
import { Counter } from 'shared/ui/Counter';
import { Text } from 'shared/ui/Text';

type Props = {
  data: {
    id: number;
    name: string;
    notification_count: number;
    type: 'general' | 'support' | 'travel' | 'delivery';
  }[];
  filter: 'general' | 'support' | 'travel' | 'delivery';
  onChangeFilter: (
    value: 'general' | 'support' | 'travel' | 'delivery',
  ) => void;
};

export const Filters = (props: Props) => {
  const { data, filter, onChangeFilter } = props;
  const insets = useSafeAreaInsets();

  return (
    <FlatList
      data={data}
      keyExtractor={i => i.id.toString()}
      horizontal
      contentContainerStyle={{
        gap: 4,
        paddingLeft: 16 + insets.left,
        paddingRight: 16 + insets.right,
      }}
      renderItem={({ item }) => (
        <Item
          type={item.type}
          text={item.name}
          notification_count={item.notification_count}
          selected={item.type === filter}
          onPress={() => onChangeFilter(item.type)}
        />
      )}
    />
  );
};

type ItemProps = {
  text: string;
  notification_count: number;
  type: 'general' | 'support' | 'travel' | 'delivery';
  selected: boolean;
  onPress: () => void;
};

const Item = memo((props: ItemProps) => {
  const { text, notification_count, type, onPress, selected } = props;
  const { theme_value } = useAppStore();

  const getIcons = useCallback(() => {
    switch (type) {
      case 'general':
        return (
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: selected
                  ? colors[theme_value].background
                  : colors[theme_value].container,
              },
            ]}
          >
            <Layers color={colors[theme_value].danger} />
          </View>
        );
      case 'delivery':
        return (
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: selected
                  ? colors[theme_value].background
                  : colors[theme_value].container,
              },
            ]}
          >
            <TransferCart />
          </View>
        );
      case 'support':
        return (
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: selected
                  ? colors[theme_value].background
                  : colors[theme_value].container,
              },
            ]}
          >
            <Support />
          </View>
        );
      case 'travel':
        return (
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: selected
                  ? colors[theme_value].background
                  : colors[theme_value].container,
              },
            ]}
          >
            <Earth />
          </View>
        );
      default:
        return (
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: selected
                  ? colors[theme_value].background
                  : colors[theme_value].container,
              },
            ]}
          >
            <TransferCart />
          </View>
        );
    }
  }, [selected, theme_value, type]);

  return (
    <TouchableOpacity
      style={[
        styles.itemContainer,
        {
          backgroundColor: selected
            ? colors[theme_value].container
            : 'transparent',
        },
      ]}
      onPress={() => onPress()}
    >
      <View style={styles.itemView}>
        {getIcons()}
        {notification_count ? (
          <View style={styles.notif_count_view}>
            <Counter value={notification_count} />
          </View>
        ) : null}
      </View>
      <Text style={{ color: colors[theme_value].textSecondary }}>{text}</Text>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  itemContainer: {
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
  },
  itemView: {
    position: 'relative',
  },
  iconContainer: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 23,
  },
  itemText: {},
  itemImage: {
    width: 46,
    height: 46,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  notif_count_view: {
    position: 'absolute',
    right: 0,
    top: 0,
  },
});
