import React from 'react';
import { FlatList } from 'react-native';
import { Filters } from './ui/Filters';
import { useForm } from 'react-hook-form';
import { ChatItem } from './ui/ChatItem';
import dayjs from 'dayjs';

const filtersData: {
  id: number;
  name: string;
  notification_count: number;
  type: 'general' | 'support' | 'travel' | 'delivery';
}[] = [
  {
    id: 0,
    name: 'General',
    notification_count: 14,
    type: 'general',
  },
  {
    id: 1,
    name: 'Support',
    notification_count: 0,
    type: 'support',
  },
  {
    id: 2,
    name: 'Travel',
    notification_count: 9,
    type: 'travel',
  },
  {
    id: 3,
    name: 'Delivery',
    notification_count: 0,
    type: 'delivery',
  },
];

const chats: {
  id: number;
  first_name: string;
  last_name: string | null;
  avatar: string | null;
  message: string;
  delivery_product: string | null;
  unread_messages: number;
  created_at: string;
  updated_at: string;
  sender: number; // user id
}[] = [
  {
    id: 0,
    first_name: 'Bertha',
    last_name: 'Buck',
    avatar: 'https://mdbcdn.b-cdn.net/img/new/avatars/5.webp',
    delivery_product: 'Gucci Wmns Re-Web Sneakers',
    message: 'I can deliver this item for you. What about the reward?',
    unread_messages: 4,
    created_at: dayjs().set('h', 19).set('m', 4).toISOString(),
    updated_at: dayjs().set('h', 19).set('m', 4).toISOString(),
    sender: 1,
  },
  {
    id: 1,
    first_name: 'Chris',
    last_name: 'Mendoza',
    avatar: 'https://mdbcdn.b-cdn.net/img/new/avatars/2.webp',
    delivery_product: null,
    message: 'It will cost you $45.',
    unread_messages: 0,
    created_at: dayjs().subtract(1, 'd').toISOString(),
    updated_at: dayjs().subtract(1, 'd').toISOString(),
    sender: 0,
  },
  {
    id: 2,
    first_name: 'Charlotte',
    last_name: 'Mayer',
    avatar: null,
    delivery_product: 'iPhone 17 Pro Max 256GB Orange',
    message: 'I can deliver this item for you. What about the reward?',
    unread_messages: 0,
    created_at: dayjs().set('M', 6).set('date', 30).toISOString(),
    updated_at: dayjs().set('M', 6).set('date', 30).toISOString(),
    sender: 2,
  },
];

export const Chats = () => {
  const { watch, setValue } = useForm<{
    filter: 'general' | 'support' | 'travel' | 'delivery';
  }>({
    defaultValues: {
      filter: 'general',
    },
  });
  const { filter } = watch();

  return (
    <FlatList
      data={chats}
      keyExtractor={item => item.id.toString()}
      ListHeaderComponent={
        <Filters
          data={filtersData}
          filter={filter}
          onChangeFilter={value => setValue('filter', value)}
        />
      }
      contentContainerStyle={{ gap: 16 }}
      renderItem={({ item }) => (
        <ChatItem
          avatar={item.avatar}
          name={item.first_name + ' ' + item.last_name}
          delivery_product={item.delivery_product}
          message={item.message}
          sender={item.sender}
          date={item.updated_at}
          onPress={() => {}}
          style={{ marginHorizontal: 16 }}
          unread_message={item.unread_messages}
        />
      )}
    />
  );
};
