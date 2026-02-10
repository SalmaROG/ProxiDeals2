import React, { useRef } from 'react';
import { View, ActivityIndicator, Text, TouchableOpacity, ScrollView } from 'react-native';
import Mapbox from '@rnmapbox/maps';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { MAPBOX_TOKEN, MAPBOX_STYLE, DEFAULT_LOCATION } from '../config/mapbox';
import useDealsMap from '../hooks/Usedealsmap';
import { usePromoNotifications } from '../hooks/usePromoNotifications';
import PromoNotificationBanner from './PromoNotificationBanner';
import CategoryFilter from './CategoryFilter';
import PromotionsModal from './PromotionsModal';
import styles from "../styles/DealsMapStyle";

Mapbox.setAccessToken(MAPBOX_TOKEN);

export default function DealsMap({ onDealPress, navigation }) {
  const mapRef = useRef(null);
  const cameraRef = useRef(null);

  const { newPromo, isConnected } = usePromoNotifications();

  const {
    location,
    loading,
    permissionStatus,
    magasins,
    categories,
    selectedCategory,
    nearbyMagasins,
    nearbyMagasin,
    routeGeometry,
    routeInfo,
    selectedMagasin,
    showPromoModal,
    setShowPromoModal,
    requestLocationPermission,
    showRouteToMagasin,
    clearSelection,
    setSelectedMagasin,
    filterByCategory,
    clearCategoryFilter,
    PROXIMITY_RADIUS,
  } = useDealsMap(cameraRef, newPromo);

  const handlePromoNotificationPress = () => {
    if (newPromo?.magasin) {
      if (cameraRef.current && newPromo.magasin.latitude && newPromo.magasin.longitude) {
        cameraRef.current.setCamera({
          centerCoordinate: [newPromo.magasin.longitude, newPromo.magasin.latitude],
          zoomLevel: 16,
          animationDuration: 1000,
        });
      }
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#62397d" />
        <Text style={styles.loadingText}>Chargement de la carte...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <PromoNotificationBanner 
        promo={newPromo} 
        onPress={handlePromoNotificationPress}
      />

      <View style={styles.categoryFilterContainer}>
        <CategoryFilter
           categories={categories}
           selectedCategory={selectedCategory}
           onSelectCategory={filterByCategory}
           onClearFilter={clearCategoryFilter}
        />
      </View>


      <Mapbox.MapView
        ref={mapRef}
        style={styles.map}
        styleURL={MAPBOX_STYLE}
        zoomEnabled={true}
        scrollEnabled={true}
        pitchEnabled={true}
        rotateEnabled={true}
      >
        <Mapbox.Camera
          ref={cameraRef}
          defaultSettings={{
            centerCoordinate: location 
              ? [location.longitude, location.latitude]
              : magasins.length > 0
                ? [magasins[0].longitude, magasins[0].latitude]
                : [DEFAULT_LOCATION.longitude, DEFAULT_LOCATION.latitude],
            zoomLevel: 12,
          }}
        />

        {permissionStatus === 'granted' && <Mapbox.UserLocation visible={true} />}

        {/* Marqueurs magasins */}
        {magasins.map((magasin) => (
          <Mapbox.PointAnnotation
            key={`magasin-${magasin.id}`}
            id={`magasin-${magasin.id}`}
            coordinate={[magasin.longitude, magasin.latitude]}
            onSelected={() => {
              setSelectedMagasin(magasin);
              if (location) {
                showRouteToMagasin(magasin);
              }
            }}
          >
            <View style={[
              styles.markerContainer,
              (nearbyMagasin?.id === magasin.id || selectedMagasin?.id === magasin.id) && styles.markerContainerNearby
            ]}>
              <MaterialCommunityIcons 
                name="store" 
                size={24} 
                color={(nearbyMagasin?.id === magasin.id || selectedMagasin?.id === magasin.id) ? "#FF6B6B" : "#62397d"} 
              />
              {magasin.promotions?.length > 0 && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>
                    -{Math.max(...magasin.promotions.map(p => p.tauxReduction))}%
                  </Text>
                </View>
              )}
            </View>
          </Mapbox.PointAnnotation>
        ))}

        {/* Buffer de proximité */}
        {nearbyMagasin && (
          <Mapbox.ShapeSource
            id="proximity-buffer"
            shape={{
              type: 'Feature',
              geometry: {
                type: 'Point',
                coordinates: [nearbyMagasin.longitude, nearbyMagasin.latitude],
              },
            }}
          >
            <Mapbox.CircleLayer
              id="proximity-circle"
              style={{
                circleRadius: PROXIMITY_RADIUS,
                circleColor: '#FF6B6B',
                circleOpacity: 0.2,
                circleStrokeWidth: 2,
                circleStrokeColor: '#FF6B6B',
              }}
            />
          </Mapbox.ShapeSource>
        )}

        {/* Itinéraire */}
        {routeGeometry && (
          <Mapbox.ShapeSource id="route-source" shape={routeGeometry}>
            <Mapbox.LineLayer
              id="route-line"
              style={{
                lineColor: '#FF6B6B',
                lineWidth: 4,
                lineCap: 'round',
                lineJoin: 'round',
              }}
            />
          </Mapbox.ShapeSource>
        )}
      </Mapbox.MapView>

      {/* Banner permission */}
      {permissionStatus !== 'granted' && (
        <View style={styles.permissionBanner}>
          <MaterialCommunityIcons name="map-marker-off" size={24} color="#FF9800" />
          <Text style={styles.bannerText}>
            Activez la localisation pour la détection de proximité
          </Text>
          <TouchableOpacity 
            style={styles.bannerButton}
            onPress={requestLocationPermission}
          >
            <Text style={styles.bannerButtonText}>Activer</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Indicateur WebSocket (DEV) */}
      {__DEV__ && (
        <View style={[styles.wsIndicator, { backgroundColor: isConnected ? '#4CAF50' : '#F44336' }]}>
          <Text style={styles.wsIndicatorText}>
            {isConnected ? '🟢 WS' : '🔴 WS'}
          </Text>
        </View>
      )}

     
      {selectedMagasin && !showPromoModal && (
        <View style={styles.selectedMagasinCard}>
          <View style={styles.cardHeader}>
            <View style={{ flex: 1 }}>
              {nearbyMagasin?.id === selectedMagasin.id && (
                <Text style={styles.proximityBadge}>
                   À proximité ({PROXIMITY_RADIUS}m)
                </Text>
              )}
              <Text style={styles.cardTitle}>{selectedMagasin.nom}</Text>
              
           
              {routeInfo && (
                <View style={styles.routeInfoContainer}>
                  <View style={styles.routeInfoBadge}>
                    <MaterialCommunityIcons name="map-marker-distance" size={14} color="#62397d" />
                    <Text style={styles.routeInfoText}>
                      {routeInfo.distance >= 1000 
                        ? `${(routeInfo.distance / 1000).toFixed(1)} km`
                        : `${Math.round(routeInfo.distance)} m`
                      }
                    </Text>
                  </View>
                  <View style={styles.routeInfoBadge}>
                    <MaterialCommunityIcons name="walk" size={14} color="#62397d" />
                    <Text style={styles.routeInfoText}>
                      {Math.ceil(routeInfo.duration / 60)} min
                    </Text>
                  </View>
                </View>
              )}
            </View>
            <TouchableOpacity 
              onPress={clearSelection}
              style={styles.closeCardButton}
            >
              <MaterialCommunityIcons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Aperçu promotions */}
          {selectedMagasin.promotions?.length > 0 && (
            <View style={styles.promotionsPreview}>
              <Text style={styles.promoCount}>
                 {selectedMagasin.promotions.length} promotion(s)
              </Text>
              <TouchableOpacity 
                style={styles.viewAllButton}
                onPress={() => setShowPromoModal(true)}
              >
                <Text style={styles.viewAllText}>Voir tout</Text>
                <MaterialCommunityIcons name="chevron-right" size={20} color="#62397d" />
              </TouchableOpacity>
            </View>
          )}

          {/* Bouton itinéraire */}
          {location && (
            <TouchableOpacity 
              style={styles.routeButton}
              onPress={() => showRouteToMagasin(selectedMagasin)}
            >
              <MaterialCommunityIcons name="directions" size={20} color="#fff" />
              <Text style={styles.routeButtonText}>Afficher l'itinéraire</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

     
      <PromotionsModal
        visible={showPromoModal}
        magasin={selectedMagasin}
        routeInfo={routeInfo}
        onClose={() => setShowPromoModal(false)}
      />

      {/* Légende */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <MaterialCommunityIcons name="store" size={18} color="#62397d" />
          <Text style={styles.legendText}>{magasins.length} magasins</Text>
        </View>
        {selectedCategory && (
          <View style={styles.legendItem}>
            <MaterialCommunityIcons name="filter" size={18} color="#62397d" />
            <Text style={styles.legendText}>{selectedCategory.nom}</Text>
          </View>
        )}
      </View>
    </View>
  );
}