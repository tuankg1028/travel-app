import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { Rating } from 'react-native-ratings';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Property } from '../../types';
import { Colors, Typography, BorderRadius, Spacing } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';

interface PropertyCardProps {
  property: Property;
  onPress: () => void;
  showFavoriteButton?: boolean;
  compact?: boolean;
  style?: any;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - (Spacing.lg * 2);
const COMPACT_CARD_WIDTH = (width - (Spacing.lg * 3)) / 2;

const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onPress,
  showFavoriteButton = true,
  compact = false,
  style,
}) => {
  const { user, toggleFavorite } = useAppStore();
  const isFavorite = user?.favorites.includes(property.id) || false;

  const handleFavoritePress = () => {
    toggleFavorite(property.id);
  };

  const formatPrice = (amount: number, currency: string) => {
    if (currency === 'VND') {
      return `${amount.toLocaleString('vi-VN')}₫`;
    }
    return `$${amount}`;
  };

  const cardWidth = compact ? COMPACT_CARD_WIDTH : CARD_WIDTH;
  const imageHeight = compact ? 120 : 200;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { width: cardWidth },
        compact && styles.compactCard,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <FastImage
          source={{ uri: property.images[0] }}
          style={[styles.image, { height: imageHeight }]}
          resizeMode={FastImage.resizeMode.cover}
        />
        
        {showFavoriteButton && (
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleFavoritePress}
            activeOpacity={0.8}
          >
            <Icon
              name="heart"
              size={16}
              color={isFavorite ? Colors.heart : Colors.background}
              solid={isFavorite}
            />
          </TouchableOpacity>
        )}
        
        <View style={styles.ratingContainer}>
          <Icon name="star" size={12} color={Colors.star} solid />
          <Text style={styles.ratingText}>
            {property.rating.average.toFixed(1)}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={compact ? 2 : 1}>
          {property.title}
        </Text>
        
        <View style={styles.locationRow}>
          <Icon name="map-marker-alt" size={12} color={Colors.textSecondary} />
          <Text style={styles.location} numberOfLines={1}>
            {property.location.city}
          </Text>
        </View>

        {!compact && (
          <View style={styles.featuresRow}>
            <View style={styles.feature}>
              <Icon name="bed" size={12} color={Colors.textSecondary} />
              <Text style={styles.featureText}>
                {property.features.bedrooms || 1} phòng
              </Text>
            </View>
            <View style={styles.feature}>
              <Icon name="bath" size={12} color={Colors.textSecondary} />
              <Text style={styles.featureText}>
                {property.features.bathrooms || 1} WC
              </Text>
            </View>
            <View style={styles.feature}>
              <Icon name="users" size={12} color={Colors.textSecondary} />
              <Text style={styles.featureText}>
                {property.features.guests} khách
              </Text>
            </View>
          </View>
        )}

        <View style={styles.priceRow}>
          <Text style={styles.price}>
            {formatPrice(property.price.amount, property.price.currency)}
          </Text>
          <Text style={styles.priceUnit}>/{property.price.period === 'night' ? 'đêm' : 'tháng'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: Spacing.md,
  },
  compactCard: {
    marginRight: Spacing.md,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  favoriteButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.overlayLight,
    borderRadius: BorderRadius.full,
    padding: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingContainer: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  ratingText: {
    fontSize: 12,
    color: Colors.background,
    fontWeight: Typography.weights.semibold,
    marginLeft: 3,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  location: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.xs,
    flex: 1,
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  featureText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: Typography.weights.bold,
    color: '#00AA6C',
  },
  priceUnit: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 2,
  },
});

export default PropertyCard;