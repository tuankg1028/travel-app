import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { RootStackParamList } from '../../types';
import { useAppStore } from '../../stores/useAppStore';
import { Colors, Typography, Spacing } from '../../constants';
import PropertyCard from '../../components/cards/PropertyCard';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

type FavoritesScreenNavigationProp = StackNavigationProp<RootStackParamList>;

const FavoritesScreen: React.FC = () => {
  const navigation = useNavigation<FavoritesScreenNavigationProp>();
  
  const {
    user,
    favoriteProperties,
    isUserLoading,
    fetchUser,
    toggleFavorite,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [filteredProperties, setFilteredProperties] = useState(favoriteProperties);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    // Filter favorites based on search query
    if (searchQuery.trim()) {
      const filtered = favoriteProperties.filter(property =>
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProperties(filtered);
    } else {
      setFilteredProperties(favoriteProperties);
    }
  }, [favoriteProperties, searchQuery]);

  const handlePropertyPress = (propertyId: string) => {
    navigation.navigate('PropertyDetails', { propertyId });
  };

  const handleRemoveFavorite = (propertyId: string, propertyTitle: string) => {
    Alert.alert(
      'Xóa khỏi danh sách yêu thích',
      `Bạn có chắc muốn xóa "${propertyTitle}" khỏi danh sách yêu thích?`,
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => toggleFavorite(propertyId),
        },
      ]
    );
  };

  const handleSearchClear = () => {
    setSearchQuery('');
  };

  const renderPropertyCard = ({ item, index }: any) => (
    <View style={viewMode === 'grid' ? styles.gridItem : styles.listItem}>
      <PropertyCard
        property={item}
        onPress={() => handlePropertyPress(item.id)}
        compact={viewMode === 'grid'}
        showFavoriteButton={true}
      />
      
      {/* Remove from favorites button */}
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => handleRemoveFavorite(item.id, item.title)}
      >
        <Icon name="trash-alt" size={16} color={Colors.error} />
      </TouchableOpacity>
    </View>
  );

  const renderEmptyState = () => {
    if (searchQuery && filteredProperties.length === 0 && favoriteProperties.length > 0) {
      // Search returned no results but has favorites
      return (
        <View style={styles.emptyState}>
          <Icon name="search" size={64} color={Colors.textLight} />
          <Text style={styles.emptyStateTitle}>Không tìm thấy kết quả</Text>
          <Text style={styles.emptyStateSubtitle}>
            Không tìm thấy chỗ nghỉ yêu thích nào phù hợp với từ khóa "{searchQuery}"
          </Text>
          <Button
            title="Xóa tìm kiếm"
            variant="outline"
            onPress={handleSearchClear}
            style={{ marginTop: Spacing.lg }}
          />
        </View>
      );
    }

    // No favorites at all
    return (
      <View style={styles.emptyState}>
        <Icon name="heart" size={64} color={Colors.textLight} />
        <Text style={styles.emptyStateTitle}>Chưa có chỗ nghỉ yêu thích</Text>
        <Text style={styles.emptyStateSubtitle}>
          Khám phá các chỗ nghỉ tuyệt vời và thêm vào danh sách yêu thích của bạn
        </Text>
        <Button
          title="Tìm kiếm chỗ nghỉ"
          onPress={() => {
            // Navigate to search tab
            navigation.getParent()?.navigate('SearchTab');
          }}
          style={{ marginTop: Spacing.lg }}
        />
      </View>
    );
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.titleContainer}>
        <Text style={styles.screenTitle}>Yêu thích</Text>
        <Text style={styles.subtitle}>
          {favoriteProperties.length} chỗ nghỉ
        </Text>
      </View>

      {favoriteProperties.length > 0 && (
        <>
          {/* Search Input */}
          <Input
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Tìm trong danh sách yêu thích..."
            leftIcon="search"
            style={styles.searchInput}
          />

          {/* View Mode Toggle */}
          <View style={styles.controls}>
            <Text style={styles.resultsText}>
              {searchQuery 
                ? `${filteredProperties.length} kết quả tìm kiếm`
                : `${favoriteProperties.length} chỗ nghỉ yêu thích`
              }
            </Text>
            
            <View style={styles.viewModeContainer}>
              <TouchableOpacity
                style={[
                  styles.viewModeButton,
                  viewMode === 'list' && styles.activeViewMode,
                ]}
                onPress={() => setViewMode('list')}
              >
                <Icon
                  name="list"
                  size={16}
                  color={viewMode === 'list' ? Colors.background : Colors.textSecondary}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.viewModeButton,
                  viewMode === 'grid' && styles.activeViewMode,
                ]}
                onPress={() => setViewMode('grid')}
              >
                <Icon
                  name="th-large"
                  size={16}
                  color={viewMode === 'grid' ? Colors.background : Colors.textSecondary}
                />
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredProperties}
        renderItem={renderPropertyCard}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={!isUserLoading ? renderEmptyState : null}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode} // Force re-render when view mode changes
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isUserLoading}
            onRefresh={fetchUser}
            tintColor={Colors.primary}
          />
        }
      />

      {/* Loading State */}
      {isUserLoading && favoriteProperties.length === 0 && (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Đang tải danh sách yêu thích...</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    paddingBottom: Spacing.xl,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    backgroundColor: Colors.background,
  },
  titleContainer: {
    marginBottom: Spacing.lg,
  },
  screenTitle: {
    fontSize: Typography.sizes['3xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
  },
  searchInput: {
    marginBottom: Spacing.md,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultsText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  viewModeContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 4,
    padding: 2,
  },
  viewModeButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 2,
  },
  activeViewMode: {
    backgroundColor: Colors.primary,
  },
  listItem: {
    position: 'relative',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  gridItem: {
    position: 'relative',
    flex: 1,
    marginHorizontal: Spacing.xs,
    marginBottom: Spacing.md,
  },
  removeButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.xl,
    backgroundColor: Colors.background,
    borderRadius: 20,
    padding: Spacing.sm,
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing['3xl'],
    paddingHorizontal: Spacing.lg,
  },
  emptyStateTitle: {
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.md,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
  },
});

export default FavoritesScreen;