import { Image } from 'expo-image';
import { Platform, StyleSheet, View, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function Updates() {
  const recentUpdates = [
    {
      id: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      cover: "https://m.media-amazon.com/images/I/81YzHKeWq7L._AC_UF1000,1000_QL80_.jpg",
      category: "Fiction",
      updateType: "new_chapter",
      chapter: "Chapter 12",
      timeAgo: "2 hours ago",
      isNew: true
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      cover: "https://m.media-amazon.com/images/I/91bYsX41DVL._AC_UF1000,1000_QL80_.jpg",
      category: "Self-Help",
      updateType: "book_completed",
      chapter: "Completed",
      timeAgo: "5 hours ago",
      isNew: true
    },
    {
      id: 3,
      title: "Dune",
      author: "Frank Herbert",
      cover: "https://m.media-amazon.com/images/I/81Ua99CURsL._SL1500_.jpg",
      category: "Sci-Fi",
      updateType: "new_edition",
      chapter: "Special Edition",
      timeAgo: "1 day ago",
      isNew: false
    },
    {
      id: 4,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      cover: "https://m.media-amazon.com/images/I/41bsvxNUSdL._SY445_SX342_FMwebp_.jpg",
      category: "Thriller",
      updateType: "new_chapter",
      chapter: "Chapter 8",
      timeAgo: "2 days ago",
      isNew: false
    },
    {
      id: 5,
      title: "Educated",
      author: "Tara Westover",
      cover: "https://m.media-amazon.com/images/I/41goWDE1PUL._SY300_SX300_QL70_FMwebp_.jpg",
      category: "Memoir",
      updateType: "audiobook_added",
      chapter: "Audiobook Available",
      timeAgo: "3 days ago",
      isNew: false
    }
  ];

  const getUpdateIcon = (updateType) => {
    switch (updateType) {
      case 'new_chapter':
        return { name: 'menu-book', color: '#6366F1' };
      case 'book_completed':
        return { name: 'check-circle', color: '#10B981' };
      case 'new_edition':
        return { name: 'auto-awesome', color: '#F59E0B' };
      case 'audiobook_added':
        return { name: 'headphones', color: '#8B5CF6' };
      default:
        return { name: 'update', color: '#6366F1' };
    }
  };

  const getUpdateText = (updateType) => {
    switch (updateType) {
      case 'new_chapter':
        return 'New chapter available';
      case 'book_completed':
        return 'Book completed';
      case 'new_edition':
        return 'New edition released';
      case 'audiobook_added':
        return 'Audiobook added';
      default:
        return 'Updated';
    }
  };

  const renderUpdateItem = ({ item }) => {
    const icon = getUpdateIcon(item.updateType);
    
    return (
      <TouchableOpacity style={styles.updateCard}>
        {item.isNew && <View style={styles.newBadge}><Text style={styles.newBadgeText}>NEW</Text></View>}
        
        <Image source={{ uri: item.cover }} style={styles.bookCover} />
        
        <View style={styles.updateContent}>
          <View style={styles.updateHeader}>
            <View style={styles.updateType}>
              <MaterialIcons name={icon.name} size={16} color={icon.color} />
              <Text style={styles.updateTypeText}>{getUpdateText(item.updateType)}</Text>
            </View>
            <Text style={styles.timeAgo}>{item.timeAgo}</Text>
          </View>
          
          <Text style={styles.bookTitle}>{item.title}</Text>
          <Text style={styles.bookAuthor}>{item.author}</Text>
          
          <View style={styles.updateDetails}>
            <Text style={styles.chapterText}>{item.chapter}</Text>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>
          </View>
          
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.buttonText}>Read Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton}>
              <MaterialIcons name="bookmark-border" size={20} color="#6366F1" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Updates</Text>
        <Text style={styles.headerSubtitle}>Recent activity in your library</Text>
      </View>

      {/* Stats Overview */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{recentUpdates.filter(item => item.isNew).length}</Text>
          <Text style={styles.statLabel}>New Updates</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{recentUpdates.length}</Text>
          <Text style={styles.statLabel}>Total This Week</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <MaterialIcons name="menu-book" size={20} color="#6366F1" />
          <Text style={styles.statLabel}>Reading</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionButtonsRow}>
          <TouchableOpacity style={styles.quickActionButton}>
            <MaterialIcons name="download" size={24} color="#6366F1" />
            <Text style={styles.quickActionText}>Download All</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <MaterialIcons name="notifications" size={24} color="#6366F1" />
            <Text style={styles.quickActionText}>Notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <MaterialIcons name="filter-list" size={24} color="#6366F1" />
            <Text style={styles.quickActionText}>Filter</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Updates List */}
      <View style={styles.updatesSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Updates</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={recentUpdates}
          renderItem={renderUpdateItem}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    backgroundColor: "#6366F1",
    padding: 24,
    paddingTop: 60,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  headerSubtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    marginTop: -40,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6366F1',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E2E8F0',
  },
  quickActions: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 16,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quickActionText: {
    marginTop: 8,
    fontSize: 12,
    color: '#6366F1',
    fontWeight: '500',
    textAlign: 'center',
  },
  updatesSection: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    color: '#6366F1',
    fontWeight: '600',
  },
  updateCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  newBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  newBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  bookCover: {
    width: 80,
    height: 120,
    borderRadius: 8,
    marginRight: 16,
  },
  updateContent: {
    flex: 1,
  },
  updateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  updateType: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  updateTypeText: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 4,
    fontWeight: '500',
  },
  timeAgo: {
    fontSize: 12,
    color: '#94A3B8',
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 2,
  },
  bookAuthor: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 8,
  },
  updateDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  chapterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366F1',
  },
  categoryTag: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 10,
    color: '#6366F1',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  primaryButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 8,
    borderRadius: 8,
  },
});