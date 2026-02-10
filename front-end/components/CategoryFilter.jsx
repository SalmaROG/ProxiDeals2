// components/CategoryFilter.jsx - VERSION OPTIMISÉE ET CORRIGÉE
import React, { useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const CATEGORY_ICONS = {
  'Alimentation': 'food',
  'Électronique': 'laptop',
  'Vêtements': 'tshirt-crew',
  'Mode': 'tshirt-crew',
  'Restaurant': 'silverware-fork-knife',
  'Sport': 'basketball',
  'Beauté': 'spa',
  'Santé': 'hospital-box',
  'Loisirs': 'gamepad-variant',
  'Voyage': 'airplane',
  'Services': 'account-tie',
  'Maison & Jardin': 'home',
  'Livres': 'book-open-variant',
  'Jouets': 'toy-brick',
};


const getCategoryIcon = (categoryName) => {
  return CATEGORY_ICONS[categoryName] || 'tag';
};


const CategoryButton = React.memo(({ 
  category, 
  isSelected, 
  onPress,
  isAllButton = false
}) => {
  const handlePress = useCallback(() => {
    onPress(category);
  }, [category, onPress]);

  const icon = isAllButton ? 'format-list-bulleted' : getCategoryIcon(category?.nom);
  const label = isAllButton ? 'Tout' : category?.nom;

  return (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        isSelected && styles.categoryChipActive
      ]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <MaterialCommunityIcons 
        name={icon} 
        size={18} 
        color={isSelected ? "#fff" : "#62397d"} 
      />
      <Text style={[
        styles.categoryText,
        isSelected && styles.categoryTextActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}, (prevProps, nextProps) => {

  return (
    prevProps.isSelected === nextProps.isSelected &&
    prevProps.category?.id === nextProps.category?.id
  );
});


const CategoryFilter = React.memo(({ 
  categories, 
  selectedCategory, 
  onSelectCategory, 
  onClearFilter 
}) => {
  
  const handleCategoryPress = useCallback((category) => {
    if (selectedCategory?.id === category?.id) {

      onClearFilter();
    } else {
      onSelectCategory(category);
    }
  }, [selectedCategory, onSelectCategory, onClearFilter]);


  const handleAllPress = useCallback(() => {
    onClearFilter();
  }, [onClearFilter]);

 
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={100}>
      
        <CategoryButton
          category={null}
          isSelected={!selectedCategory}
          onPress={handleAllPress}
          isAllButton={true}
        />

    
        {categories.map((category) => (
          <CategoryButton
            key={category.id}
            category={category}
            isSelected={selectedCategory?.id === category.id}
            onPress={handleCategoryPress}
          />
        ))}
      </ScrollView>
    </View>
  );
});

export default CategoryFilter;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 10,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#f8f4f9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#d9abca',
    minWidth: 80,
    justifyContent: 'center',
  },
  categoryChipActive: {
    backgroundColor: '#62397d',
    borderColor: '#62397d',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#62397d',
  },
  categoryTextActive: {
    color: '#fff',
  },
});