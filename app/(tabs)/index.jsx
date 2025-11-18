import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const [randomBooks, setRandomBooks] = useState([]);
  const [featuredBook, setFeaturedBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const mockBooks = [
      {
        id: 1,
        title: "The Midnight Library",
        author: "Matt Haig",
        cover:
          "https://m.media-amazon.com/images/I/81YzHKeWq7L._AC_UF1000,1000_QL80_.jpg",
        category: "Fiction",
        rating: 4.5,
      },
      {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        cover:
          "https://m.media-amazon.com/images/I/91bYsX41DVL._AC_UF1000,1000_QL80_.jpg",
        category: "Self-Help",
        rating: 4.7,
      },
      {
        id: 3,
        title: "Dune",
        author: "Frank Herbert",
        cover:
          "https://m.media-amazon.com/images/I/81Ua99CURsL._SL1500_.jpg",
        category: "Sci-Fi",
        rating: 4.8,
      },
      {
        id: 4,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        cover:
          "https://m.media-amazon.com/images/I/41bsvxNUSdL._SY445_SX342_FMwebp_.jpg",
        category: "Thriller",
        rating: 4.3,
      },
      {
        id: 5,
        title: "Educated",
        author: "Tara Westover",
        cover:
          "https://m.media-amazon.com/images/I/41goWDE1PUL._SY300_SX300_QL70_FMwebp_.jpg",
        category: "Memoir",
        rating: 4.6,
      },
    ];

    setRandomBooks(mockBooks);
    setFeaturedBook(mockBooks[Math.floor(Math.random() * mockBooks.length)]);
  }, []);

  const categories = [
    "Fiction",
    "Non-Fiction",
    "Mystery",
    "Sci-Fi",
    "Biography",
    "History",
    "Romance",
    "Self-Help",
  ];

  const renderBookItem = ({ item }) => (
    <TouchableOpacity style={styles.bookCard}>
      <Image source={{ uri: item.cover }} style={styles.bookCover} />
      <Text style={styles.bookTitle} numberOfLines={1}>
        {item.title}
      </Text>
      <Text style={styles.bookAuthor}>{item.author}</Text>
      <View style={styles.ratingContainer}>
        <MaterialIcons name="star" size={16} color="#FFD700" />
        <Text style={styles.ratingText}>{item.rating}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <View style={styles.categoryIcon}>
        <MaterialIcons name="menu-book" size={24} color="#6366F1" />
      </View>
      <Text style={styles.categoryText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      <StatusBar
        backgroundColor="#6366F1"
        barStyle="light-content"
      />
      
      {/* Fixed Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>BookWorm</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialIcons name="favorite-border" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialIcons name="account-circle" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <MaterialIcons
            name="search"
            size={20}
            color="#64748B"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for books or authors..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Featured Book */}
        {featuredBook && (
          <View style={styles.featuredContainer}>
            <Text style={styles.sectionTitle}>Featured Today</Text>
            <View style={styles.featuredCard}>
              <Image
                source={{ uri: featuredBook.cover }}
                style={styles.featuredImage}
              />
              <View style={styles.featuredDetails}>
                <Text style={styles.featuredCategory}>
                  {featuredBook.category}
                </Text>
                <Text style={styles.featuredTitle}>{featuredBook.title}</Text>
                <Text style={styles.featuredAuthor}>{featuredBook.author}</Text>
                <View style={styles.ratingContainer}>
                  <MaterialIcons name="star" size={20} color="#FFD700" />
                  <Text style={styles.featuredRating}>
                    {featuredBook.rating}
                  </Text>
                </View>
                <View style={styles.featuredButtons}>
                  <TouchableOpacity style={styles.primaryButton}>
                    <Text style={styles.buttonText}>Read Now</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.secondaryButton}>
                    <Text style={styles.secondaryButtonText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Categories */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Browse Categories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          />
        </View>

        {/* Recommended Books */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Recommended For You</Text>
          <FlatList
            data={randomBooks}
            renderItem={renderBookItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bookList}
          />
        </View>

        {/* All Books */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>All Books</Text>
          <FlatList
            data={randomBooks}
            renderItem={renderBookItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.twoColumnWrapper}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  contentContainer: {
    paddingTop: 16, // Add some top padding to separate from header
  },
  header: {
    backgroundColor: "#6366F1",
    padding: 16,
    paddingTop: StatusBar.currentHeight, // Account for status bar height
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000, // Ensure header stays on top
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  headerIcons: {
    flexDirection: "row",
  },
  iconButton: {
    marginLeft: 16,
  },
  searchContainer: {
    backgroundColor: "#fff",
    borderRadius: 8,
    margin: 16,
    marginTop: 80, // Make space for the fixed header
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 48,
    color: "#1E293B",
    fontSize: 16,
  },
  featuredContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1E293B",
  },
  featuredCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featuredImage: {
    width: width * 0.35,
    height: 200,
  },
  featuredDetails: {
    flex: 1,
    padding: 16,
  },
  featuredCategory: {
    color: "#6366F1",
    fontWeight: "600",
    marginBottom: 4,
    fontSize: 12,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#1E293B",
  },
  featuredAuthor: {
    color: "#64748B",
    marginBottom: 8,
    fontSize: 14,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  featuredRating: {
    marginLeft: 4,
    fontWeight: "600",
    color: "#1E293B",
  },
  featuredButtons: {
    flexDirection: "row",
  },
  primaryButton: {
    backgroundColor: "#6366F1",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#6366F1",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  secondaryButtonText: {
    color: "#6366F1",
    fontWeight: "600",
  },
  sectionContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  categoryList: {
    paddingRight: 16,
  },
  categoryCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginRight: 12,
    width: 100,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoryIcon: {
    backgroundColor: "#EEF2FF",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
    color: "#1E293B",
  },
  bookList: {
    paddingRight: 16,
  },
  bookCard: {
    width: 140,
    marginRight: 16,
  },
  bookCover: {
    width: 140,
    height: 200,
    borderRadius: 8,
    marginBottom: 8,
  },
  bookTitle: {
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 2,
    fontSize: 14,
  },
  bookAuthor: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 4,
  },
  ratingText: {
    fontSize: 12,
    marginLeft: 4,
    color: "#1E293B",
  },
  twoColumnWrapper: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
});