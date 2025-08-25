import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';

const products = [
  {
    name: 'ルイヴィトン',
    cate: 'ショルダーバッグ',
    price: '00,000,000',
    soldOut: false,
    liked: true,
  },
  {
    name: 'ルイヴィトン',
    cate: 'ショルダーバッグ',
    price: '225,703',
    soldOut: false,
    liked: true,
  },
  {
    name: 'ルイヴィトン',
    cate: 'ショルダーバッグ',
    price: null,
    soldOut: true,
    liked: false,
  },
  {
    name: 'テイクアップ',
    cate: 'ショルダーバッグ',
    price: '4,427',
    soldOut: false,
    liked: true,
  },
  {
    name: 'バレンシアガ',
    cate: 'ショルダーバッグ',
    price: '15,309',
    soldOut: false,
    liked: true,
  },
  {
    name: 'エルメス',
    cate: 'ショルダーバッグ',
    price: '105,780',
    soldOut: false,
    liked: true,
  },
  // Add more products if needed
];

const ProductCard = ({ name, price, soldOut, liked, image, cate }) => (
  <View style={styles.card}>
    <View>
      {/** FIXME: remove this */}
      <View style={styles.imagePlaceholder} />
      <Image style={styles.imageProduct} source={image} />
    </View>
    <Text style={styles.name}>{name}</Text>
    <Text style={styles.cate}>{cate}</Text>
    <View style={styles.priceRow}>
      {soldOut ? (
        <Text style={styles.soldOut}>SOLD OUT</Text>
      ) : (
        <Text style={styles.price}>¥{price}</Text>
      )}
      <Text style={[styles.heart, liked && styles.heartLiked]}>♥</Text>
    </View>
    <TouchableOpacity
      style={[styles.cartButton, soldOut && styles.cartButtonDisabled]}
      disabled={soldOut}
    >
      <Text
        style={[
          styles.cartButtonText,
          soldOut && styles.cartButtonTextDisabled,
        ]}
      >
        カートに追加
      </Text>
    </TouchableOpacity>
  </View>
);

const FavoriteItemList = () => (
  <View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.count}>9件</Text>
      <View style={styles.headerButtons}>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerButtonText}>クーポン対象</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerButtonText}>下取り可能</Text>
        </TouchableOpacity>
      </View>
    </View>
    <FlatList
      data={products}
      renderItem={({ item }) => <ProductCard {...item} />}
      keyExtractor={(_, idx) => idx.toString()}
      numColumns={3}
      contentContainerStyle={styles.grid}
    />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 24 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  count: { fontSize: 24, fontWeight: 'bold', marginRight: 16, color: '#555' },
  headerButtons: { flexDirection: 'row' },
  headerButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  headerButtonText: { fontSize: 14, color: '#555' },
  grid: { paddingHorizontal: 8 },
  card: {
    flex: 1,
    margin: 6,
    borderRadius: 16,
  },
  imagePlaceholder: {
    position: 'absolute',
    width: '100%',
    height: 'auto',
    aspectRatio: 1,
    backgroundColor: '#e9eaf0',
    borderRadius: 12,
    marginBottom: 8,
  },
  imageProduct: {
    width: '100%',
    height: 'auto',
    aspectRatio: 1,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#595757',
    marginTop: 12,
  },
  cate: {
    fontSize: 12,
    fontWeight: '500',
    color: '#A5A5A5',
    marginTop: 8,
  },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  price: { fontWeight: 'bold', fontSize: 12, color: '#595757', marginRight: 6 },
  soldOut: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#595757',
    marginRight: 6,
  },
  heart: { fontSize: 20, color: '#ccc' },
  heartLiked: { color: '#f44' },
  cartButton: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 6,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cartButtonDisabled: { backgroundColor: '#f2f3f7', borderColor: '#f2f3f7' },
  cartButtonText: { color: '#595757', fontWeight: 'bold', fontSize: 12 },
  cartButtonTextDisabled: { color: '#bbb' },
});

export default FavoriteItemList;
