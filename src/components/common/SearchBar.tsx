import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Colors, Typography, BorderRadius, Spacing } from '../../constants';

interface SearchBarProps {
  onLocationPress: () => void;
  onDatePress: () => void;
  onGuestsPress: () => void;
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: { adults: number; children: number };
  onSearchPress?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  onLocationPress,
  onDatePress,
  onGuestsPress,
  location,
  checkIn,
  checkOut,
  guests,
  onSearchPress,
}) => {
  const formatGuestCount = () => {
    if (!guests) return '2 khách';
    const total = guests.adults + guests.children;
    return `${total} khách`;
  };

  const formatDateRange = () => {
    if (!checkIn && !checkOut) return 'Chọn ngày';
    if (!checkOut) return checkIn;
    return `${checkIn} - ${checkOut}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        {/* Location Section */}
        <TouchableOpacity style={styles.section} onPress={onLocationPress}>
          <View style={styles.sectionContent}>
            <Icon name="map-marker-alt" size={16} color={Colors.primary} />
            <View style={styles.textContainer}>
              <Text style={styles.label}>Địa điểm</Text>
              <Text style={styles.value} numberOfLines={1}>
                {location || 'Tìm địa điểm'}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <View style={styles.divider} />

        {/* Date Section */}
        <TouchableOpacity style={styles.section} onPress={onDatePress}>
          <View style={styles.sectionContent}>
            <Icon name="calendar-alt" size={16} color={Colors.primary} />
            <View style={styles.textContainer}>
              <Text style={styles.label}>Ngày</Text>
              <Text style={styles.value} numberOfLines={1}>
                {formatDateRange()}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <View style={styles.divider} />

        {/* Guests Section */}
        <TouchableOpacity style={styles.section} onPress={onGuestsPress}>
          <View style={styles.sectionContent}>
            <Icon name="users" size={16} color={Colors.primary} />
            <View style={styles.textContainer}>
              <Text style={styles.label}>Khách</Text>
              <Text style={styles.value}>
                {formatGuestCount()}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Search Button */}
        {onSearchPress && (
          <>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.searchButton} onPress={onSearchPress}>
              <Icon name="search" size={16} color={Colors.background} />
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  searchContainer: {
    backgroundColor: Colors.background,
    borderRadius: 28,
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  section: {
    flex: 1,
    paddingVertical: Spacing.md,
  },
  sectionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  textContainer: {
    marginLeft: Spacing.sm,
    flex: 1,
  },
  label: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
    marginBottom: 1,
  },
  value: {
    fontSize: 13,
    color: Colors.text,
    fontWeight: Typography.weights.semibold,
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.divider,
    marginVertical: Spacing.xs,
  },
  searchButton: {
    backgroundColor: Colors.primary,
    borderRadius: 24,
    padding: 12,
    marginRight: 2,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 48,
    minHeight: 48,
  },
});

export default SearchBar;