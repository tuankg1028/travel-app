import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { RootStackParamList, SearchFilters } from '../../types';
import { useAppStore } from '../../stores/useAppStore';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';
import SearchBar from '../../components/common/SearchBar';
import PropertyCard from '../../components/cards/PropertyCard';
import FilterPanel from '../../components/common/FilterPanel';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

type SearchScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Search'>;
type SearchScreenRouteProp = {
  key: string;
  name: 'Search';
  params?: { filters?: Partial<SearchFilters> };
};

const SearchScreen: React.FC = () => {
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const route = useRoute<SearchScreenRouteProp>();
  
  const {
    searchQuery,
    searchResults,
    isSearching,
    searchFilters,
    searchProperties,
    setSearchQuery,
    setSearchFilters,
    clearSearchResults,
  } = useAppStore();

  const [showFilters, setShowFilters] = useState(false);
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  useEffect(() => {
    // Apply filters from navigation params if provided
    if (route.params?.filters) {
      setSearchFilters(route.params.filters);
    }
  }, [route.params?.filters]);

  useEffect(() => {
    // Perform initial search if there's a query
    if (searchQuery) {
      handleSearch();
    }
  }, []);

  const handleSearch = () => {
    if (localQuery.trim()) {
      searchProperties(localQuery.trim(), searchFilters);
      setSearchQuery(localQuery.trim());
    }
  };

  const handlePropertyPress = (propertyId: string) => {
    navigation.navigate('PropertyDetails', { propertyId });
  };

  const handleLocationPress = () => {
    // In a real app, this would open a location picker
    console.log('Open location picker');
  };

  const handleDatePress = () => {
    // In a real app, this would open a date picker
    console.log('Open date picker');
  };

  const handleGuestsPress = () => {
    // In a real app, this would open a guests selector
    console.log('Open guests selector');
  };

  const handleFilterApply = (filters: SearchFilters) => {
    setSearchFilters(filters);
    if (searchQuery) {
      searchProperties(searchQuery, filters);
    }
  };

  const handleFilterReset = () => {
    const defaultFilters: SearchFilters = {
      guests: { adults: 2, children: 0 },
      priceRange: { min: 0, max: 10000000 },
      propertyTypes: [],
      amenities: [],
      rating: 0,
    };
    setSearchFilters(defaultFilters);
    if (searchQuery) {
      searchProperties(searchQuery, defaultFilters);
    }
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (searchFilters.propertyTypes.length > 0) count++;
    if (searchFilters.amenities.length > 0) count++;
    if (searchFilters.rating > 0) count++;
    if (searchFilters.priceRange.max < 10000000) count++;
    return count;
  };

  const renderPropertyCard = ({ item, index }: any) => (
    <PropertyCard
      property={item}
      onPress={() => handlePropertyPress(item.id)}
      compact={viewMode === 'grid'}
      style={
        viewMode === 'grid'
          ? {
              width: '48%',
              marginLeft: index % 2 === 0 ? 0 : '4%',
              marginBottom: Spacing.md,
            }
          : { marginHorizontal: Spacing.lg, marginBottom: Spacing.md }
      }
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Icon name="search" size={64} color={Colors.textLight} />
      <Text style={styles.emptyStateTitle}>
        {searchQuery ? 'Không tìm thấy kết quả' : 'Tìm kiếm chỗ nghỉ'}
      </Text>
      <Text style={styles.emptyStateSubtitle}>
        {searchQuery
          ? 'Hãy thử thay đổi từ khóa hoặc bộ lọc'
          : 'Nhập tên thành phố, khu vực hoặc tên chỗ nghỉ'}
      </Text>
      {searchQuery && (
        <Button
          title="Xóa tìm kiếm"
          variant="outline"
          onPress={() => {
            setLocalQuery('');
            clearSearchResults();
          }}
          style={{ marginTop: Spacing.lg }}
        />
      )}
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      {/* Search Input */}
      <Input
        value={localQuery}
        onChangeText={setLocalQuery}
        placeholder="Tìm kiếm chỗ nghỉ..."
        leftIcon="search"
        onSubmitEditing={handleSearch}
        returnKeyType="search"
        style={styles.searchInput}
      />

      {/* Quick Search Bar */}
      <SearchBar
        onLocationPress={handleLocationPress}
        onDatePress={handleDatePress}
        onGuestsPress={handleGuestsPress}
        guests={searchFilters.guests}
      />

      {/* Filter and View Mode Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilters(true)}
        >
          <Icon name="filter" size={16} color={Colors.primary} />
          <Text style={styles.filterText}>
            Bộ lọc
            {getActiveFiltersCount() > 0 && ` (${getActiveFiltersCount()})`}
          </Text>
        </TouchableOpacity>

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
              color={viewMode === 'list' ? Colors.primary : Colors.textSecondary}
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
              color={viewMode === 'grid' ? Colors.primary : Colors.textSecondary}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Results Header */}
      {searchQuery && (
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>
            {isSearching ? 'Đang tìm kiếm...' : `${searchResults.length} kết quả`}
            {searchQuery && (
              <Text style={styles.searchTerm}> cho "{searchQuery}"</Text>
            )}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={searchResults}
        renderItem={renderPropertyCard}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={!isSearching ? renderEmptyState : null}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode} // Force re-render when view mode changes
        contentContainerStyle={
          viewMode === 'grid' ? styles.gridContainer : styles.listContainer
        }
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isSearching}
            onRefresh={() => searchQuery && handleSearch()}
            tintColor={Colors.primary}
          />
        }
      />

      {/* Loading Overlay */}
      {isSearching && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Đang tìm kiếm...</Text>
        </View>
      )}

      {/* Filter Panel */}
      <FilterPanel
        visible={showFilters}
        filters={searchFilters}
        onClose={() => setShowFilters(false)}
        onApply={handleFilterApply}
        onReset={handleFilterReset}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
  },
  searchInput: {
    marginHorizontal: Spacing.lg,
    marginBottom: 0,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  filterText: {
    fontSize: Typography.sizes.sm,
    color: Colors.primary,
    marginLeft: Spacing.sm,
    fontWeight: Typography.weights.medium,
  },
  viewModeContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.sm,
    padding: 2,
  },
  viewModeButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  activeViewMode: {
    backgroundColor: Colors.primary,
  },
  resultsHeader: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  resultsCount: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.medium,
    color: Colors.text,
  },
  searchTerm: {
    fontWeight: Typography.weights.normal,
    color: Colors.textSecondary,
  },
  listContainer: {
    paddingBottom: Spacing.xl,
  },
  gridContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing['3xl'],
    paddingHorizontal: Spacing.lg,
  },
  emptyStateTitle: {
    fontSize: Typography.sizes.xl,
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
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.overlayLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: Typography.sizes.md,
    color: Colors.text,
    marginTop: Spacing.md,
  },
});

export default SearchScreen;