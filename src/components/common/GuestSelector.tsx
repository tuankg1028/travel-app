import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

interface GuestSelectorProps {
  adults: number;
  children: number;
  onAdultsChange: (count: number) => void;
  onChildrenChange: (count: number) => void;
  maxAdults?: number;
  maxChildren?: number;
}

const GuestSelector: React.FC<GuestSelectorProps> = ({
  adults,
  children,
  onAdultsChange,
  onChildrenChange,
  maxAdults = 16,
  maxChildren = 8,
}) => {
  const handleAdultsDecrease = () => {
    if (adults > 1) {
      onAdultsChange(adults - 1);
    }
  };

  const handleAdultsIncrease = () => {
    if (adults < maxAdults) {
      onAdultsChange(adults + 1);
    }
  };

  const handleChildrenDecrease = () => {
    if (children > 0) {
      onChildrenChange(children - 1);
    }
  };

  const handleChildrenIncrease = () => {
    if (children < maxChildren) {
      onChildrenChange(children + 1);
    }
  };

  const CounterButton: React.FC<{
    onPress: () => void;
    disabled: boolean;
    icon: string;
  }> = ({ onPress, disabled, icon }) => (
    <TouchableOpacity
      style={[styles.counterButton, disabled && styles.counterButtonDisabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Icon
        name={icon}
        size={16}
        color={disabled ? Colors.textLight : Colors.primary}
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Adults */}
      <View style={styles.guestRow}>
        <View style={styles.guestInfo}>
          <Text style={styles.guestLabel}>Người lớn</Text>
          <Text style={styles.guestDescription}>Từ 13 tuổi trở lên</Text>
        </View>
        <View style={styles.counter}>
          <CounterButton
            onPress={handleAdultsDecrease}
            disabled={adults <= 1}
            icon="minus"
          />
          <Text style={styles.counterText}>{adults}</Text>
          <CounterButton
            onPress={handleAdultsIncrease}
            disabled={adults >= maxAdults}
            icon="plus"
          />
        </View>
      </View>

      <View style={styles.divider} />

      {/* Children */}
      <View style={styles.guestRow}>
        <View style={styles.guestInfo}>
          <Text style={styles.guestLabel}>Trẻ em</Text>
          <Text style={styles.guestDescription}>Từ 2-12 tuổi</Text>
        </View>
        <View style={styles.counter}>
          <CounterButton
            onPress={handleChildrenDecrease}
            disabled={children <= 0}
            icon="minus"
          />
          <Text style={styles.counterText}>{children}</Text>
          <CounterButton
            onPress={handleChildrenIncrease}
            disabled={children >= maxChildren}
            icon="plus"
          />
        </View>
      </View>

      {/* Total Summary */}
      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Tổng cộng: {adults + children} khách
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
  },
  guestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.lg,
  },
  guestInfo: {
    flex: 1,
  },
  guestLabel: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.medium,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  guestDescription: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButtonDisabled: {
    backgroundColor: Colors.surface,
    borderColor: Colors.divider,
  },
  counterText: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginHorizontal: Spacing.lg,
    minWidth: 24,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
  },
  summary: {
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    marginTop: Spacing.sm,
  },
  summaryText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary,
    textAlign: 'center',
  },
});

export default GuestSelector;