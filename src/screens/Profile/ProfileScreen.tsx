import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import FastImage from 'react-native-fast-image';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';
import { useAppStore } from '../../stores/useAppStore';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';
import Button from '../../components/common/Button';

type ProfileScreenNavigationProp = StackNavigationProp<RootStackParamList>;

interface MenuItemProps {
  icon: string;
  title: string;
  subtitle?: string;
  onPress: () => void;
  rightComponent?: React.ReactNode;
  showChevron?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({
  icon,
  title,
  subtitle,
  onPress,
  rightComponent,
  showChevron = true,
}) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuItemLeft}>
      <View style={styles.iconContainer}>
        <Icon name={icon} size={16} color={Colors.primary} />
      </View>
      <View style={styles.menuItemContent}>
        <Text style={styles.menuItemTitle}>{title}</Text>
        {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
      </View>
    </View>
    <View style={styles.menuItemRight}>
      {rightComponent}
      {showChevron && !rightComponent && (
        <Icon name="chevron-right" size={14} color={Colors.textLight} />
      )}
    </View>
  </TouchableOpacity>
);

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  
  const {
    user,
    bookings,
    favoriteProperties,
    fetchUser,
    fetchBookings,
    isUserLoading,
  } = useAppStore();

  const [notifications, setNotifications] = useState(user?.preferences.notifications || true);

  useEffect(() => {
    fetchUser();
    fetchBookings();
  }, [fetchUser, fetchBookings]);

  useEffect(() => {
    if (user) {
      setNotifications(user.preferences.notifications);
    }
  }, [user]);

  const handleEditProfile = () => {
    Alert.alert('Chỉnh sửa hồ sơ', 'Tính năng đang phát triển');
  };

  const handleBookingHistory = () => {
    Alert.alert('Lịch sử đặt phòng', 'Tính năng đang phát triển');
  };

  const handleAbout = () => {
    Alert.alert('Về ứng dụng', 'Phiên bản 1.0.0\nỨng dụng đặt chỗ nghỉ du lịch');
  };

  const handleSignOut = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất?',
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Đăng xuất', style: 'destructive', onPress: () => {
          Alert.alert('Đăng xuất', 'Đã đăng xuất thành công');
        }},
      ]
    );
  };

  const toggleNotifications = (value: boolean) => {
    setNotifications(value);
    Alert.alert('Cài đặt', `Thông báo đã được ${value ? 'bật' : 'tắt'}`);
  };

  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Đang tải thông tin người dùng...</Text>
      </View>
    );
  }

  const confirmedBookingsCount = bookings.filter(b => b.status === 'confirmed').length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.profileInfo}>
            <FastImage
              source={{ uri: user.avatar }}
              style={styles.avatar}
            />
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              <View style={styles.userStats}>
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>{confirmedBookingsCount}</Text>
                  <Text style={styles.statLabel}>Đặt phòng</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>{favoriteProperties.length}</Text>
                  <Text style={styles.statLabel}>Yêu thích</Text>
                </View>
              </View>
            </View>
          </View>
          <Button
            title="Chỉnh sửa"
            variant="outline"
            size="small"
            onPress={handleEditProfile}
            style={styles.editButton}
          />
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tài khoản</Text>
          <View style={styles.menuGroup}>
            <MenuItem
              icon="user"
              title="Thông tin cá nhân"
              subtitle="Cập nhật thông tin và tài liệu"
              onPress={handleEditProfile}
            />
            <MenuItem
              icon="calendar-check"
              title="Lịch sử đặt phòng"
              subtitle={`${bookings.length} đặt phòng`}
              onPress={handleBookingHistory}
            />
            <MenuItem
              icon="heart"
              title="Danh sách yêu thích"
              subtitle={`${favoriteProperties.length} chỗ nghỉ`}
              onPress={() => navigation.getParent()?.navigate('FavoritesTab')}
            />
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cài đặt</Text>
          <View style={styles.menuGroup}>
            <MenuItem
              icon="bell"
              title="Thông báo"
              subtitle="Nhận thông báo về đặt phòng và ưu đãi"
              onPress={() => {}}
              rightComponent={
                <Switch
                  value={notifications}
                  onValueChange={toggleNotifications}
                  trackColor={{ false: Colors.border, true: Colors.primaryLight }}
                  thumbColor={notifications ? Colors.primary : Colors.textLight}
                />
              }
              showChevron={false}
            />
            <MenuItem
              icon="language"
              title="Ngôn ngữ"
              subtitle={user.preferences.language === 'vi' ? 'Tiếng Việt' : 'English'}
              onPress={() => Alert.alert('Cài đặt ngôn ngữ', 'Tính năng đang phát triển')}
            />
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hỗ trợ</Text>
          <View style={styles.menuGroup}>
            <MenuItem
              icon="question-circle"
              title="Trợ giúp & Hỗ trợ"
              onPress={() => Alert.alert('Hỗ trợ', 'Tính năng đang phát triển')}
            />
            <MenuItem
              icon="info-circle"
              title="Về ứng dụng"
              subtitle="Phiên bản 1.0.0"
              onPress={handleAbout}
            />
          </View>
        </View>

        {/* Sign Out */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
            <Icon name="sign-out-alt" size={16} color={Colors.error} />
            <Text style={styles.signOutText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>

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
  profileHeader: {
    backgroundColor: Colors.background,
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: Spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  userEmail: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  userStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  statLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 20,
    backgroundColor: Colors.divider,
    marginHorizontal: Spacing.lg,
  },
  editButton: {
    alignSelf: 'flex-start',
  },
  section: {
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  menuGroup: {
    backgroundColor: Colors.background,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primaryLight + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.medium,
    color: Colors.text,
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    marginHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.error + '30',
  },
  signOutText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.medium,
    color: Colors.error,
    marginLeft: Spacing.sm,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
});

export default ProfileScreen;