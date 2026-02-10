import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  RefreshControl,
  Alert,
  ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMyPromotions } from '../hooks/useMyPromotions';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import styles from '../styles/MerchantHomeStyle';

export default function MerchantHomeScreen({ navigation }) {
  const { 
    promotions, 
    loading, 
    refreshing, 
    handleRefresh, 
    deletePromotion 
  } = useMyPromotions();

  const handleDelete = (promotion) => {
    Alert.alert(
      'Supprimer la promotion',
      `Êtes-vous sûr de vouloir supprimer "${promotion.titre}" ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await deletePromotion(promotion.id);
              Alert.alert('Succès', 'Promotion supprimée avec succès');
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer la promotion');
            }
          },
        },
      ]
    );
  };

  const renderPromotionCard = ({ item }) => {
    const isExpired = new Date(item.dateFin) < new Date();
    const isActive = item.isActive && !isExpired;

    return (
      <View style={[styles.promoCard, !isActive && styles.promoCardInactive]}>
        {/* Header */}
        <View style={styles.promoHeader}>
          <View style={styles.promoHeaderLeft}>
            <Text style={styles.promoTitre} numberOfLines={2}>
              {item.titre}
            </Text>
            <Text style={styles.promoMagasin}>
              <Ionicons name="storefront" size={14} color="#62397d" />
              {' '}{item.magasin?.nom || 'Magasin'}
            </Text>
          </View>
          
          {/* Badge de réduction */}
          <View style={styles.promoBadge}>
            <Text style={styles.promoBadgeText}>-{item.tauxReduction}%</Text>
          </View>
        </View>

        {/* Description */}
        <Text style={styles.promoDescription} numberOfLines={2}>
          {item.description}
        </Text>

        {/* Dates */}
        <View style={styles.promoDates}>
          <View style={styles.promoDateItem}>
            <Ionicons name="calendar-outline" size={16} color="#666" />
            <Text style={styles.promoDateText}>
              {format(new Date(item.dateDebut), 'dd MMM', { locale: fr })}
            </Text>
          </View>
          <Ionicons name="arrow-forward" size={16} color="#999" />
          <View style={styles.promoDateItem}>
            <Ionicons name="calendar-outline" size={16} color="#666" />
            <Text style={styles.promoDateText}>
              {format(new Date(item.dateFin), 'dd MMM yyyy', { locale: fr })}
            </Text>
          </View>
        </View>

        {/* Catégories */}
        {item.categories && item.categories.length > 0 && (
          <View style={styles.promoCategoriesContainer}>
            {item.categories.slice(0, 3).map(cat => (
              <View key={cat.id} style={styles.promoCategoryTag}>
                <Text style={styles.promoCategoryText}>{cat.nom}</Text>
              </View>
            ))}
            {item.categories.length > 3 && (
              <Text style={styles.promoMoreCategories}>
                +{item.categories.length - 3}
              </Text>
            )}
          </View>
        )}

        {/* Statut */}
        <View style={styles.promoFooter}>
          <View style={[
            styles.promoStatus,
            isActive ? styles.promoStatusActive : styles.promoStatusInactive
          ]}>
            <Ionicons 
              name={isActive ? 'checkmark-circle' : 'close-circle'} 
              size={16} 
              color={isActive ? '#10b981' : '#ef4444'} 
            />
            <Text style={[
              styles.promoStatusText,
              isActive ? styles.promoStatusTextActive : styles.promoStatusTextInactive
            ]}>
              {isExpired ? 'Expirée' : isActive ? 'Active' : 'Inactive'}
            </Text>
          </View>

          {/* Actions */}
          <View style={styles.promoActions}>
            <TouchableOpacity 
              style={styles.promoActionBtn}
              onPress={() => navigation.navigate('EditPromotion', { promotion: item })}
            >
              <Ionicons name="pencil" size={20} color="#62397d" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.promoActionBtn}
              onPress={() => handleDelete(item)}
            >
              <Ionicons name="trash-outline" size={20} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="pricetag-outline" size={80} color="#d1d5db" />
      <Text style={styles.emptyStateTitle}>Aucune promotion</Text>
      <Text style={styles.emptyStateText}>
        Créez votre première promotion pour attirer plus de clients !
      </Text>
      <TouchableOpacity 
        style={styles.emptyStateButton}
        onPress={() => navigation.navigate('CreatePromotion')}
      >
        <Ionicons name="add" size={24} color="#fff" />
        <Text style={styles.emptyStateButtonText}>Créer une promotion</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading && promotions.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#62397d" />
        <Text style={styles.loadingText}>Chargement des promotions...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Mes Promotions</Text>
          <Text style={styles.headerSubtitle}>
            {promotions.length} promotion{promotions.length > 1 ? 's' : ''}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.createButton}
          onPress={() => navigation.navigate('CreatePromotion')}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Liste des promotions */}
      <FlatList
        data={promotions}
        renderItem={renderPromotionCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#62397d']}
            tintColor="#62397d"
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}