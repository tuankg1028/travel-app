import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Text,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Colors, Typography, BorderRadius, Spacing } from '../../constants';

interface ImageGalleryProps {
  images: string[];
  height?: number;
  showIndicator?: boolean;
  showCounter?: boolean;
}

const { width } = Dimensions.get('window');

const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  height = 250,
  showIndicator = true,
  showCounter = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    setCurrentIndex(index);
  };

  if (!images || images.length === 0) {
    return (
      <View style={[styles.container, { height }]}>
        <View style={styles.placeholder}>
          <Icon name="image" size={50} color={Colors.textLight} />
          <Text style={styles.placeholderText}>Không có ảnh</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { height }]}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {images.map((image, index) => (
          <FastImage
            key={index}
            source={{ uri: image }}
            style={[styles.image, { width }]}
            resizeMode={FastImage.resizeMode.cover}
          />
        ))}
      </ScrollView>

      {showCounter && images.length > 1 && (
        <View style={styles.counter}>
          <Text style={styles.counterText}>
            {currentIndex + 1}/{images.length}
          </Text>
        </View>
      )}

      {showIndicator && images.length > 1 && (
        <View style={styles.indicatorContainer}>
          {images.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                index === currentIndex && styles.activeIndicator,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    backgroundColor: Colors.surface,
  },
  scrollView: {
    flex: 1,
  },
  image: {
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  placeholderText: {
    fontSize: Typography.sizes.md,
    color: Colors.textLight,
    marginTop: Spacing.sm,
  },
  counter: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.overlay,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  counterText: {
    fontSize: Typography.sizes.sm,
    color: Colors.background,
    fontWeight: Typography.weights.medium,
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: Spacing.md,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.overlayLight,
    marginHorizontal: 3,
  },
  activeIndicator: {
    backgroundColor: Colors.background,
    width: 20,
  },
});

export default ImageGallery;