import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '../../constants';
import Icon from 'react-native-vector-icons/FontAwesome5';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  style,
  textStyle,
}) => {
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: BorderRadius.md,
      borderWidth: 1,
    };

    // Size styles
    const sizeStyles: Record<string, ViewStyle> = {
      small: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        minHeight: 36,
      },
      medium: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        minHeight: 44,
      },
      large: {
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.lg,
        minHeight: 52,
      },
    };

    // Variant styles
    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: disabled ? Colors.textLight : Colors.primary,
        borderColor: disabled ? Colors.textLight : Colors.primary,
      },
      secondary: {
        backgroundColor: disabled ? Colors.surface : Colors.secondary,
        borderColor: disabled ? Colors.surface : Colors.secondary,
      },
      outline: {
        backgroundColor: 'transparent',
        borderColor: disabled ? Colors.textLight : Colors.primary,
      },
      text: {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      opacity: disabled ? 0.6 : 1,
    };
  };

  const getTextStyle = (): TextStyle => {
    const sizeStyles: Record<string, TextStyle> = {
      small: {
        fontSize: Typography.sizes.sm,
      },
      medium: {
        fontSize: Typography.sizes.md,
      },
      large: {
        fontSize: Typography.sizes.lg,
      },
    };

    const variantStyles: Record<string, TextStyle> = {
      primary: {
        color: Colors.background,
        fontWeight: Typography.weights.semibold,
      },
      secondary: {
        color: Colors.background,
        fontWeight: Typography.weights.semibold,
      },
      outline: {
        color: disabled ? Colors.textLight : Colors.primary,
        fontWeight: Typography.weights.medium,
      },
      text: {
        color: disabled ? Colors.textLight : Colors.primary,
        fontWeight: Typography.weights.medium,
      },
    };

    return {
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' || variant === 'secondary' ? Colors.background : Colors.primary}
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Icon
              name={icon}
              size={Typography.sizes.md}
              color={getTextStyle().color}
              style={{ marginRight: Spacing.sm }}
            />
          )}
          <Text style={[getTextStyle(), textStyle]}>{title}</Text>
          {icon && iconPosition === 'right' && (
            <Icon
              name={icon}
              size={Typography.sizes.md}
              color={getTextStyle().color}
              style={{ marginLeft: Spacing.sm }}
            />
          )}
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;