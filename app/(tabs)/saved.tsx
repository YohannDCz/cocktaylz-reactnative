import Card from '@/components/card';
import { useAppSelector } from '@/store/hooks';
import { FlatList } from 'react-native';

export default function TabTwoScreen() {
  const savedCocktails = useAppSelector((state: any) => state.savedCocktails.savedCocktails);

  return (
    <FlatList data={savedCocktails} renderItem={({ item }) => <Card data={item} key1={item.id} />} />
  );
}