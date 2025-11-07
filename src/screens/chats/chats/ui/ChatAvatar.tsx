import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { DeliveryIcon, UserSingle } from 'shared/icons';
import { useAppStore } from 'shared/store';
import { colors } from 'shared/styles/colors';

type Props = {
  url: string | null;
  delivery_show: boolean;
};

export const ChatAvatar = (props: Props) => {
  const { url, delivery_show } = props;
  const { theme_value } = useAppStore();

  return (
    <View style={styles.container}>
      {url ? (
        <Image
          style={{ width: 46, height: 46, borderRadius: 16 }}
          source={{ uri: url }}
        />
      ) : (
        <UserSingle color={colors[theme_value].textSecondary} />
      )}
      {delivery_show ? (
        <View
          style={[
            styles.deliveryView,
            {
              backgroundColor: colors[theme_value].foreground,
            },
          ]}
        >
          <DeliveryIcon size={10} />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  deliveryView: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
