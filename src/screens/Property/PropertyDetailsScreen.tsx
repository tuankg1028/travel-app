import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Rating } from 'react-native-ratings';
import FastImage from 'react-native-fast-image';
import { RootStackParamList, Property, Review } from '../../types';
import { useAppStore } from '../../stores/useAppStore';
import MockDataService from '../../services/mockData';
import { Colors, Typography, Spacing, BorderRadius, Amenities } from '../../constants';
import ImageGallery from '../../components/common/ImageGallery';
import Button from '../../components/common/Button';

type PropertyDetailsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PropertyDetails'>;
type PropertyDetailsScreenRouteProp = {
  key: string;
  name: 'PropertyDetails';
  params: { propertyId: string };
};

const PropertyDetailsScreen: React.FC = () => {
  const navigation = useNavigation<PropertyDetailsScreenNavigationProp>();
  const route = useRoute<PropertyDetailsScreenRouteProp>();
  const { propertyId } = route.params;
  
  const { user, toggleFavorite } = useAppStore();
  const [property, setProperty] = useState<Property | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  
  const isFavorite = user?.favorites.includes(propertyId) || false;

  useEffect(() => {
    loadPropertyDetails();
  }, [propertyId]);

  const loadPropertyDetails = async () => {
    try {
      setLoading(true);
      const [propertyData, reviewsData] = await Promise.all([
        MockDataService.getProperty(propertyId),
        MockDataService.getReviews(propertyId),
      ]);
      
      setProperty(propertyData);
      setReviews(reviewsData);
    } catch (error) {
      console.error('Error loading property details:', error);
      Alert.alert('Lỗi', 'Không thể tải thông tin bất động sản');
    } finally {
      setLoading(false);
    }
  };

  const handleFavoritePress = () => {
    toggleFavorite(propertyId);
  };

  const handleBookPress = () => {
    if (!property) return;
    
    navigation.navigate('Booking', {
      propertyId: property.id,
      checkIn: '',
      checkOut: '',
      guests: { adults: 2, children: 0 },
    });
  };

  const formatPrice = (amount: number, currency: string) => {
    if (currency === 'VND') {
      return `${amount.toLocaleString('vi-VN')}₫`;
    }
    return `$${amount}`;
  };

  const getAmenityIcon = (amenityId: string) => {
    const amenity = Amenities.find(a => a.id === amenityId);
    return amenity?.icon || 'check';
  };

  const getAmenityLabel = (amenityId: string) => {
    const amenity = Amenities.find(a => a.id === amenityId);
    return amenity?.label || amenityId;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  if (!property) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Không tìm thấy thông tin bất động sản</Text>
        <Button
          title="Quay lại"
          onPress={() => navigation.goBack()}
          variant="outline"
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <ImageGallery images={property.images} height={300} />
          
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={18} color={Colors.background} />
          </TouchableOpacity>
          
          {/* Favorite Button */}
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleFavoritePress}
          >
            <Icon
              name="heart"
              size={18}
              color={isFavorite ? Colors.heart : Colors.background}
              solid={isFavorite}
            />
          </TouchableOpacity>
        </View>

        {/* Property Info */}
        <View style={styles.content}>
          {/* Title and Rating */}
          <View style={styles.headerSection}>
            <Text style={styles.title}>{property.title}</Text>
            <View style={styles.ratingRow}>
              <Rating
                type="star"
                ratingCount={5}
                imageSize={16}
                readonly
                startingValue={property.rating.average}
                style={styles.rating}
              />
              <Text style={styles.ratingText}>
                {property.rating.average.toFixed(1)} ({property.rating.count} đánh giá)
              </Text>
            </View>
          </View>

          {/* Location */}
          <View style={styles.locationSection}>
            <Icon name="map-marker-alt" size={16} color={Colors.primary} />
            <Text style={styles.locationText}>
              {property.location.address}, {property.location.city}
            </Text>
          </View>

          {/* Property Features */}
          <View style={styles.featuresSection}>
            <View style={styles.feature}>
              <Icon name="bed" size={16} color={Colors.textSecondary} />
              <Text style={styles.featureText}>
                {property.features.bedrooms || 1} phòng ngủ
              </Text>
            </View>
            <View style={styles.feature}>
              <Icon name="bath" size={16} color={Colors.textSecondary} />
              <Text style={styles.featureText}>
                {property.features.bathrooms || 1} phòng tắm
              </Text>
            </View>
            <View style={styles.feature}>
              <Icon name="users" size={16} color={Colors.textSecondary} />
              <Text style={styles.featureText}>
                {property.features.guests} khách
              </Text>
            </View>
            {property.features.size && (
              <View style={styles.feature}>
                <Icon name="expand-arrows-alt" size={16} color={Colors.textSecondary} />
                <Text style={styles.featureText}>
                  {property.features.size}m²
                </Text>
              </View>
            )}
          </View>

          {/* Host Info */}
          <View style={styles.hostSection}>
            <Text style={styles.sectionTitle}>Chủ nhà</Text>
            <View style={styles.hostInfo}>
              <FastImage
                source={{ uri: property.host.avatar }}
                style={styles.hostAvatar}
              />
              <View style={styles.hostDetails}>
                <View style={styles.hostNameRow}>
                  <Text style={styles.hostName}>{property.host.name}</Text>
                  {property.host.verified && (
                    <Icon name="check-circle" size={16} color={Colors.success} />
                  )}
                </View>
                <Text style={styles.hostJoinDate}>
                  Tham gia từ {new Date(property.host.joinDate).getFullYear()}
                </Text>
                {property.host.responseRate && (
                  <Text style={styles.hostResponseRate}>
                    Tỷ lệ phản hồi: {property.host.responseRate}%
                  </Text>
                )}
              </View>
            </View>
          </View>

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>Mô tả</Text>
            <Text style={styles.description}>{property.description}</Text>
          </View>

          {/* Amenities */}
          {property.amenities.length > 0 && (
            <View style={styles.amenitiesSection}>
              <Text style={styles.sectionTitle}>Tiện nghi</Text>
              <View style={styles.amenitiesGrid}>
                {property.amenities.map((amenityId) => (
                  <View key={amenityId} style={styles.amenityItem}>
                    <Icon
                      name={getAmenityIcon(amenityId)}
                      size={16}
                      color={Colors.primary}
                    />
                    <Text style={styles.amenityText}>
                      {getAmenityLabel(amenityId)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Reviews */}
          {reviews.length > 0 && (
            <View style={styles.reviewsSection}>
              <Text style={styles.sectionTitle}>
                Đánh giá ({reviews.length})
              </Text>
              {reviews.slice(0, 3).map((review) => (
                <View key={review.id} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <FastImage
                      source={{ uri: review.userAvatar }}
                      style={styles.reviewAvatar}
                    />
                    <View style={styles.reviewInfo}>
                      <Text style={styles.reviewerName}>{review.userName}</Text>
                      <Rating
                        type="star"
                        ratingCount={5}
                        imageSize={12}
                        readonly
                        startingValue={review.rating}
                        style={styles.reviewRating}
                      />
                    </View>
                  </View>
                  <Text style={styles.reviewComment}>{review.comment}</Text>
                  <Text style={styles.reviewDate}>
                    {new Date(review.createdAt).toLocaleDateString('vi-VN')}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Policy Info */}
          <View style={styles.policySection}>
            <Text style={styles.sectionTitle}>Chính sách</Text>
            <View style={styles.policyGrid}>
              <View style={styles.policyItem}>
                <Icon name="clock" size={16} color={Colors.textSecondary} />
                <Text style={styles.policyText}>
                  Check-in: {property.checkInTime || '15:00'}
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Icon name="clock" size={16} color={Colors.textSecondary} />
                <Text style={styles.policyText}>
                  Check-out: {property.checkOutTime || '11:00'}
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Icon 
                  name={property.policies.pets ? "check" : "times"} 
                  size={16} 
                  color={property.policies.pets ? Colors.success : Colors.error} 
                />
                <Text style={styles.policyText}>
                  {property.policies.pets ? 'Cho phép' : 'Không cho phép'} thú cưng
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Icon 
                  name={property.policies.smoking ? "check" : "times"} 
                  size={16} 
                  color={property.policies.smoking ? Colors.success : Colors.error} 
                />
                <Text style={styles.policyText}>
                  {property.policies.smoking ? 'Cho phép' : 'Không cho phép'} hút thuốc
                </Text>
              </View>
            </View>
          </View>

          {/* Bottom spacing */}
          <View style={styles.bottomSpacing} />
        </View>
      </ScrollView>

      {/* Booking Footer */}
      <View style={styles.bookingFooter}>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>
            {formatPrice(property.price.amount, property.price.currency)}
          </Text>
          <Text style={styles.priceUnit}>
            /{property.price.period === 'night' ? 'đêm' : 'tháng'}
          </Text>
        </View>
        <Button
          title="Đặt ngay"
          onPress={handleBookPress}
          style={styles.bookButton}
        />
      </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
  },
  errorText: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  imageContainer: {
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: Spacing.lg,
    backgroundColor: Colors.overlay,
    borderRadius: BorderRadius.full,
    padding: Spacing.sm,
    zIndex: 10,
  },
  favoriteButton: {
    position: 'absolute',
    top: 50,
    right: Spacing.lg,
    backgroundColor: Colors.overlay,
    borderRadius: BorderRadius.full,
    padding: Spacing.sm,
    zIndex: 10,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  headerSection: {
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  title: {
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    alignSelf: 'flex-start',
    marginRight: Spacing.sm,
  },
  ratingText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  locationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  locationText: {
    fontSize: Typography.sizes.md,
    color: Colors.text,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  featuresSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  feature: {
    alignItems: 'center',
    flex: 1,
  },
  featureText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  hostSection: {
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  hostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hostAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: Spacing.md,
  },
  hostDetails: {
    flex: 1,
  },
  hostNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  hostName: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginRight: Spacing.sm,
  },
  hostJoinDate: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  hostResponseRate: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  descriptionSection: {
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  description: {
    fontSize: Typography.sizes.md,
    color: Colors.text,
    lineHeight: 24,
  },
  amenitiesSection: {
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: Spacing.sm,
  },
  amenityText: {
    fontSize: Typography.sizes.sm,
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  reviewsSection: {
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  reviewItem: {
    marginBottom: Spacing.lg,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: Spacing.sm,
  },
  reviewInfo: {
    flex: 1,
  },
  reviewerName: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.text,
    marginBottom: 2,
  },
  reviewRating: {
    alignSelf: 'flex-start',
  },
  reviewComment: {
    fontSize: Typography.sizes.sm,
    color: Colors.text,
    lineHeight: 20,
    marginBottom: Spacing.xs,
  },
  reviewDate: {
    fontSize: Typography.sizes.xs,
    color: Colors.textLight,
  },
  policySection: {
    paddingVertical: Spacing.lg,
  },
  policyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  policyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: Spacing.sm,
  },
  policyText: {
    fontSize: Typography.sizes.sm,
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
  bookingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  priceUnit: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  bookButton: {
    flex: 0,
    minWidth: 120,
  },
});

export default PropertyDetailsScreen;