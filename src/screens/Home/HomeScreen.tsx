import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';
import { useAppStore } from '../../stores/useAppStore';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';
import SearchBar from '../../components/common/SearchBar';
import PropertyCard from '../../components/cards/PropertyCard';
import Button from '../../components/common/Button';
import Icon from 'react-native-vector-icons/FontAwesome5';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const { width } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [activeTab, setActiveTab] = useState<'keyword' | 'quick'>('keyword');
  const [searchQuery, setSearchQuery] = useState('');
  
  const {
    properties,
    isPropertiesLoading,
    favoriteProperties,
    user,
    fetchProperties,
    fetchUser,
  } = useAppStore();

  useEffect(() => {
    fetchUser();
    fetchProperties();
  }, [fetchUser, fetchProperties]);

  const handlePropertyPress = (propertyId: string) => {
    navigation.navigate('PropertyDetails', { propertyId });
  };

  const handleLocationPress = () => {
    // Navigate to location picker or search
    navigation.navigate('Search');
  };

  const handleDatePress = () => {
    // Open date picker modal
    console.log('Open date picker');
  };

  const handleGuestsPress = () => {
    // Open guests selector modal  
    console.log('Open guests selector');
  };

  const handleSearchPress = () => {
    navigation.navigate('Search');
  };

  const destinations = [
    { id: 1, name: 'Trung Khánh- Cửu Trại Cầu', trending: true },
    { id: 2, name: 'Anh Quốc', trending: true },
    { id: 3, name: 'Trung Quốc', trending: true },
    { id: 4, name: 'Nhật Bản', trending: true },
    { id: 5, name: 'Thái Lan', trending: false },
    { id: 6, name: 'Hàn Quốc', trending: false },
    { id: 7, name: 'Thụy Hải', trending: false },
    { id: 8, name: 'Á Đinh', trending: false },
  ];

  const categories = [
    { id: 1, name: 'Tour hot', icon: '🔥' },
    { id: 2, name: 'Tour no shopping', icon: '🛍️' },
    { id: 3, name: 'Mùa thu Châu Âu', icon: '🍂' },
    { id: 4, name: 'Siêu khuyến mãi', icon: '💥' },
  ];

  const featuredProperties = properties.slice(0, 5);

  const renderPropertyCard = ({ item }: any) => (
    <PropertyCard
      property={item}
      onPress={() => handlePropertyPress(item.id)}
      compact={false}
      style={{ marginHorizontal: Spacing.lg }}
    />
  );

  const renderCompactPropertyCard = ({ item }: any) => (
    <PropertyCard
      property={item}
      onPress={() => handlePropertyPress(item.id)}
      compact={true}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={isPropertiesLoading}
            onRefresh={() => {
              fetchProperties();
              fetchUser();
            }}
            tintColor={Colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.appHeader}>
          <View style={styles.headerContent}>
            <View style={styles.logoContainer}>
              <View style={styles.logoIcon}>
                <Text style={styles.logoText}>J</Text>
              </View>
              <Text style={styles.appTitle}>J Travel</Text>
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.headerIconButton}>
                <Icon name="question" size={16} color={Colors.background} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerIconButton}>
                <Icon name="question" size={16} color={Colors.background} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <ImageBackground
            source={{ 
              uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
            }}
            style={styles.heroImage}
            imageStyle={styles.heroImageStyle}
          >
            <View style={styles.heroOverlay}>
              <View style={styles.heroContent}>
                <Text style={styles.heroTitle}>Tour Châu Á</Text>
                <Text style={styles.heroSubtitle}>3900 Khách hàng đã book tour Châu Á</Text>
                <Text style={styles.heroDescription}>180 Số lượng tour tại khu vực Châu Á</Text>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          {/* Search Tabs */}
          <View style={styles.searchTabs}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'keyword' && styles.activeTab]}
              onPress={() => setActiveTab('keyword')}
            >
              <Text style={[styles.tabText, activeTab === 'keyword' && styles.activeTabText]}>
                Tìm theo từ khóa
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'quick' && styles.activeTab]}
              onPress={() => setActiveTab('quick')}
            >
              <Text style={[styles.tabText, activeTab === 'quick' && styles.activeTabText]}>
                Lọc nhanh
              </Text>
            </TouchableOpacity>
          </View>

          {/* Search Input */}
          <View style={styles.searchInputContainer}>
            <Icon name="search" size={16} color={Colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Mùa thu Châu Âu"
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor={Colors.textSecondary}
            />
          </View>

          {/* Destination Filters */}
          <View style={styles.destinationsContainer}>
            {destinations.map((destination) => (
              <TouchableOpacity key={destination.id} style={styles.destinationButton}>
                <Text style={styles.destinationText}>{destination.name}</Text>
                {destination.trending && (
                  <Icon name="fire" size={12} color={Colors.secondary} />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Category Icons */}
          <View style={styles.categoriesContainer}>
            {categories.map((category) => (
              <TouchableOpacity key={category.id} style={styles.categoryButton}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryText}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Section */}
        {featuredProperties.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Nổi bật</Text>
              <Button
                title="Xem tất cả"
                variant="text"
                size="small"
                onPress={() => navigation.navigate('Search')}
              />
            </View>

            <FlatList
              data={featuredProperties}
              renderItem={renderPropertyCard}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
            />
          </View>
        )}

        {/* Popular Properties */}
        {properties.length > 5 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Phổ biến</Text>
              <Button
                title="Xem thêm"
                variant="text"
                size="small"
                onPress={() => navigation.navigate('Search')}
              />
            </View>

            <FlatList
              data={properties.slice(2, 7)}
              renderItem={renderCompactPropertyCard}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          </View>
        )}

        {/* Favorites Section */}
        {favoriteProperties.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Yêu thích của bạn</Text>
              <Button
                title="Xem tất cả"
                variant="text"
                size="small"
                onPress={() => {
                  // Navigate to favorites tab
                  navigation.getParent()?.navigate('FavoritesTab');
                }}
              />
            </View>

            <FlatList
              data={favoriteProperties.slice(0, 3)}
              renderItem={renderCompactPropertyCard}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          </View>
        )}

        {/* Empty State */}
        {!isPropertiesLoading && properties.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Không có dữ liệu bất động sản
            </Text>
            <Button
              title="Tải lại"
              variant="outline"
              onPress={fetchProperties}
            />
          </View>
        )}

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  greeting: {
    marginBottom: Spacing.md,
  },
  welcomeText: {
    fontSize: Typography.sizes['3xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.sizes.lg,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  horizontalList: {
    paddingHorizontal: Spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing['2xl'],
    paddingHorizontal: Spacing.lg,
  },
  emptyStateText: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
  // Header Styles
  appHeader: {
    backgroundColor: Colors.primary,
    paddingTop: 44, // Status bar height
    paddingBottom: Spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  logoText: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  appTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.background,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconButton: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: Colors.background,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.sm,
  },
  // Hero Banner Styles
  heroBanner: {
    marginHorizontal: Spacing.lg,
    marginTop: -Spacing.lg,
  },
  heroImage: {
    height: 180,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  heroImageStyle: {
    borderRadius: BorderRadius.lg,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'flex-end',
    padding: Spacing.lg,
  },
  heroContent: {
    marginBottom: Spacing.sm,
  },
  heroTitle: {
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.background,
    marginBottom: Spacing.xs,
  },
  heroSubtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.background,
    marginBottom: Spacing.xs,
  },
  heroDescription: {
    fontSize: Typography.sizes.sm,
    color: Colors.background,
  },
  // Search Section Styles
  searchSection: {
    backgroundColor: Colors.background,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  searchTabs: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  activeTabText: {
    color: Colors.primary,
    fontWeight: Typography.weights.semibold,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.sizes.md,
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  destinationsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.xl,
    justifyContent: 'space-between',
  },
  destinationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.sm,
    width: '48%',
  },
  destinationText: {
    fontSize: Typography.sizes.md,
    color: Colors.text,
    marginRight: Spacing.xs,
    fontWeight: Typography.weights.medium,
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: Spacing.md,
  },
  categoryButton: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  categoryText: {
    fontSize: Typography.sizes.xs,
    color: Colors.text,
    textAlign: 'center',
    fontWeight: Typography.weights.medium,
    maxWidth: 60,
  },
});

export default HomeScreen;