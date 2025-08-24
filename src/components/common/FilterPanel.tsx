import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Slider from '@react-native-community/slider';
import { SearchFilters } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, PropertyTypes, Amenities } from '../../constants';
import Button from './Button';

interface FilterPanelProps {
  visible: boolean;
  filters: SearchFilters;
  onClose: () => void;
  onApply: (filters: SearchFilters) => void;
  onReset: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  visible,
  filters,
  onClose,
  onApply,
  onReset,
}) => {
  const [localFilters, setLocalFilters] = useState<SearchFilters>(filters);

  const handlePriceChange = (values: number[]) => {
    setLocalFilters(prev => ({
      ...prev,
      priceRange: { min: values[0], max: values[1] },
    }));
  };

  const togglePropertyType = (typeId: string) => {
    setLocalFilters(prev => ({
      ...prev,
      propertyTypes: prev.propertyTypes.includes(typeId)
        ? prev.propertyTypes.filter(id => id !== typeId)
        : [...prev.propertyTypes, typeId],
    }));
  };

  const toggleAmenity = (amenityId: string) => {
    setLocalFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter(id => id !== amenityId)
        : [...prev.amenities, amenityId],
    }));
  };

  const setRating = (rating: number) => {
    setLocalFilters(prev => ({
      ...prev,
      rating: rating === prev.rating ? 0 : rating,
    }));
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: SearchFilters = {
      guests: { adults: 2, children: 0 },
      priceRange: { min: 0, max: 10000000 },
      propertyTypes: [],
      amenities: [],
      rating: 0,
    };
    setLocalFilters(resetFilters);
    onReset();
  };

  const formatPrice = (amount: number) => {
    if (amount >= 1000000) {
      return `${(amount / 1000000).toFixed(1)}M`;
    }
    if (amount >= 1000) {
      return `${(amount / 1000).toFixed(0)}K`;
    }
    return amount.toString();
  };

  return (
    <Modal
      isVisible={visible}
      onBackdropPress={onClose}
      style={styles.modal}
      backdropOpacity={0.5}
      animationIn="slideInUp"
      animationOut="slideOutDown"
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Bộ lọc</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Icon name="times" size={20} color={Colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Price Range */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Khoảng giá</Text>
            <View style={styles.priceRange}>
              <Text style={styles.priceText}>
                {formatPrice(localFilters.priceRange.min)}₫ - {formatPrice(localFilters.priceRange.max)}₫
              </Text>
            </View>
            <View style={styles.sliderContainer}>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={10000000}
                step={100000}
                value={localFilters.priceRange.max}
                onValueChange={(value) => handlePriceChange([localFilters.priceRange.min, value])}
                minimumTrackTintColor={Colors.primary}
                maximumTrackTintColor={Colors.border}
                thumbStyle={styles.sliderThumb}
              />
            </View>
          </View>

          {/* Property Types */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Loại hình</Text>
            <View style={styles.optionsGrid}>
              {PropertyTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.optionItem,
                    localFilters.propertyTypes.includes(type.id) && styles.selectedOption,
                  ]}
                  onPress={() => togglePropertyType(type.id)}
                >
                  <Icon
                    name={type.icon}
                    size={20}
                    color={
                      localFilters.propertyTypes.includes(type.id)
                        ? Colors.primary
                        : Colors.textSecondary
                    }
                  />
                  <Text
                    style={[
                      styles.optionText,
                      localFilters.propertyTypes.includes(type.id) && styles.selectedOptionText,
                    ]}
                  >
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Rating */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Đánh giá tối thiểu</Text>
            <View style={styles.ratingOptions}>
              {[3, 4, 5].map((rating) => (
                <TouchableOpacity
                  key={rating}
                  style={[
                    styles.ratingOption,
                    localFilters.rating === rating && styles.selectedRatingOption,
                  ]}
                  onPress={() => setRating(rating)}
                >
                  <View style={styles.ratingStars}>
                    {[...Array(rating)].map((_, index) => (
                      <Icon
                        key={index}
                        name="star"
                        size={14}
                        color={Colors.star}
                        solid
                        style={{ marginRight: 2 }}
                      />
                    ))}
                  </View>
                  <Text
                    style={[
                      styles.ratingText,
                      localFilters.rating === rating && styles.selectedRatingText,
                    ]}
                  >
                    {rating}+ sao
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Amenities */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tiện nghi</Text>
            <View style={styles.amenitiesGrid}>
              {Amenities.map((amenity) => (
                <TouchableOpacity
                  key={amenity.id}
                  style={[
                    styles.amenityItem,
                    localFilters.amenities.includes(amenity.id) && styles.selectedAmenity,
                  ]}
                  onPress={() => toggleAmenity(amenity.id)}
                >
                  <Icon
                    name={amenity.icon}
                    size={16}
                    color={
                      localFilters.amenities.includes(amenity.id)
                        ? Colors.primary
                        : Colors.textSecondary
                    }
                  />
                  <Text
                    style={[
                      styles.amenityText,
                      localFilters.amenities.includes(amenity.id) && styles.selectedAmenityText,
                    ]}
                  >
                    {amenity.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.bottomSpacing} />
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Button
            title="Đặt lại"
            variant="outline"
            onPress={handleReset}
            style={styles.resetButton}
          />
          <Button
            title="Áp dụng"
            onPress={handleApply}
            style={styles.applyButton}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  title: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
  },
  closeButton: {
    padding: Spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  section: {
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  priceRange: {
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  priceText: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.medium,
    color: Colors.primary,
  },
  sliderContainer: {
    paddingHorizontal: Spacing.sm,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderThumb: {
    backgroundColor: Colors.primary,
    width: 20,
    height: 20,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    margin: Spacing.xs,
    minWidth: 100,
  },
  selectedOption: {
    backgroundColor: Colors.primaryLight + '20',
    borderColor: Colors.primary,
  },
  optionText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
  },
  selectedOptionText: {
    color: Colors.primary,
    fontWeight: Typography.weights.medium,
  },
  ratingOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  ratingOption: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    minWidth: 80,
  },
  selectedRatingOption: {
    backgroundColor: Colors.primaryLight + '20',
    borderColor: Colors.primary,
  },
  ratingStars: {
    flexDirection: 'row',
    marginBottom: Spacing.xs,
  },
  ratingText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  selectedRatingText: {
    color: Colors.primary,
    fontWeight: Typography.weights.medium,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    margin: Spacing.xs,
    width: '45%',
  },
  selectedAmenity: {
    backgroundColor: Colors.primaryLight + '20',
    borderColor: Colors.primary,
  },
  amenityText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  selectedAmenityText: {
    color: Colors.primary,
    fontWeight: Typography.weights.medium,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    backgroundColor: Colors.background,
  },
  resetButton: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  applyButton: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
});

export default FilterPanel;