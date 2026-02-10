import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const { height } = Dimensions.get('window');

export default function PromotionsModal({ visible, magasin, onClose, routeInfo }) {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (visible && scrollViewRef.current) {
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      }, 100);
    }
  }, [visible]);

  if (!magasin) return null;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>

          {/* ===== HEADER ===== */}
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={styles.magasinName}>{magasin.nom}</Text>
              <Text style={styles.magasinDescription}>
                {magasin.description || 'Aucune description'}
              </Text>

              {/* Distance + durée */}
              {routeInfo && (
                <View style={styles.routeInfoContainer}>
                  <View style={styles.routeInfoItem}>
                    <MaterialCommunityIcons
                      name="map-marker-distance"
                      size={16}
                      color="#62397d"
                    />
                    <Text style={styles.routeInfoText}>
                      {routeInfo.distance >= 1000
                        ? `${(routeInfo.distance / 1000).toFixed(1)} km`
                        : `${Math.round(routeInfo.distance)} m`}
                    </Text>
                  </View>

                  <View style={styles.routeInfoItem}>
                    <MaterialCommunityIcons
                      name="walk"
                      size={16}
                      color="#62397d"
                    />
                    <Text style={styles.routeInfoText}>
                      {Math.ceil(routeInfo.duration / 60)} min
                    </Text>
                  </View>
                </View>
              )}
            </View>

            <TouchableOpacity onPress={onClose}>
              <MaterialCommunityIcons name="close" size={28} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView
            ref={scrollViewRef}
            style={styles.promotionsList}
            showsVerticalScrollIndicator
          >
            <Text style={styles.sectionTitle}>
               {magasin.promotions?.length || 0} Promotion(s)
            </Text>

            {(!magasin.promotions || magasin.promotions.length === 0) && (
              <Text style={styles.emptyText}>
                Aucune promotion disponible pour ce magasin.
              </Text>
            )}

            {magasin.promotions?.map((promo, index) => (
              <View key={promo.id} style={styles.promoCard}>
                <View style={styles.promoHeader}>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>
                      -{promo.tauxReduction}%
                    </Text>
                  </View>
                  <Text style={styles.promoNumber}>#{index + 1}</Text>
                </View>

                <Text style={styles.promoTitle}>{promo.titre}</Text>
                <Text style={styles.promoDescription}>{promo.description}</Text>

                <View style={styles.promoDates}>
                  <MaterialCommunityIcons
                    name="calendar"
                    size={16}
                    color="#999"
                  />
                  <Text style={styles.dateText}>
                    Du {new Date(promo.dateDebut).toLocaleDateString()} au{' '}
                    {new Date(promo.dateFin).toLocaleDateString()}
                  </Text>
                </View>

                {promo.categories?.length > 0 && (
                  <View style={styles.categoriesContainer}>
                    {promo.categories.map(cat => (
                      <View key={cat.id} style={styles.categoryChip}>
                        <Text style={styles.categoryText}>{cat.nom}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </ScrollView>

          {/* ===== FOOTER ===== */}
          <TouchableOpacity style={styles.okButton} onPress={onClose}>
            <Text style={styles.okButtonText}>Fermer</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },

  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: '100%',
    maxHeight: height * 0.85,
    elevation: 10,
  },

  header: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  magasinName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },

  magasinDescription: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },

  routeInfoContainer: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 12,
  },

  routeInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  routeInfoText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#62397d',
  },

  promotionsList: {
    height: height * 0.5, 
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },

  emptyText: {
    fontSize: 13,
    color: '#999',
    marginBottom: 12,
  },

  promoCard: {
    backgroundColor: '#f8f4f9',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },

  promoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  discountBadge: {
    backgroundColor: '#FF6B6B',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  discountText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  promoNumber: {
    fontSize: 11,
    color: '#999',
  },

  promoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  promoDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },

  promoDates: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },

  dateText: {
    fontSize: 11,
    color: '#999',
  },

  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },

  categoryChip: {
    backgroundColor: '#62397d',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },

  categoryText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },

  okButton: {
    backgroundColor: '#62397d',
    margin: 12,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  okButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
