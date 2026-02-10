import { View, Text, TextInput, TouchableOpacity, ScrollView, Modal, ActivityIndicator, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePromotionForm } from '../hooks/usePromotionForm';
import { useMagasinForm } from '../hooks/useMagasinForm';
import { useCategories } from '../hooks/useCategories';
import MapComponent from '../components/MapComponent';
import DatePickerInput from '../components/DatePickerInput';
import styles from '../styles/CreatePromotionStyle';
import { useState } from 'react';

export default function CreatePromotion({ navigation }) {
  const promotionForm = usePromotionForm(navigation);
  const magasinForm = useMagasinForm();
  const { categories, loading: categoriesLoading } = useCategories();

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showMagasinModal, setShowMagasinModal] = useState(false);

  const handleCreatePromotion = async () => {
    await promotionForm.handleCreatePromotion(magasinForm.selectedMagasin?.id);
  };

  const handleCreateMagasin = async () => {
    const result = await magasinForm.handleCreateMagasin();
    if (result) {
      setShowMagasinModal(false);
    }
  };

  const handleLocationChange = ({ latitude, longitude }) => {
    magasinForm.setLatitude(latitude);
    magasinForm.setLongitude(longitude);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Titre */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Titre <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Réduction de printemps"
            value={promotionForm.titre}
            onChangeText={promotionForm.setTitre}
          />
        </View>

        {/* Description */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Décrivez votre promotion..."
            value={promotionForm.description}
            onChangeText={promotionForm.setDescription}
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Dates */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <DatePickerInput
              label="Date Début"
              value={promotionForm.dateDebut}
              onChange={promotionForm.setDateDebut}
              required
            />
          </View>

          <View style={[styles.inputGroup, styles.halfWidth]}>
            <DatePickerInput
              label="Date Fin"
              value={promotionForm.dateFin}
              onChange={promotionForm.setDateFin}
              required
            />
          </View>
        </View>

        {/* Taux de réduction */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Taux de Réduction (%) <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 20"
            value={promotionForm.tauxReduction}
            onChangeText={promotionForm.setTauxReduction}
            keyboardType="decimal-pad"
          />
        </View>

        {/* Catégories */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Catégories <Text style={styles.required}>*</Text></Text>
          <TouchableOpacity 
            style={styles.selectButton}
            onPress={() => setShowCategoryModal(true)}
          >
            <Text style={styles.selectButtonText}>
              {promotionForm.selectedCategories.length === 0 
                ? 'Sélectionner des catégories' 
                : `${promotionForm.selectedCategories.length} catégorie(s) sélectionnée(s)`}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>

          {promotionForm.selectedCategories.length > 0 && (
            <View style={styles.selectedTags}>
              {promotionForm.selectedCategories.map(catId => {
                const cat = categories.find(c => c.id === catId);
                return (
                  <View key={catId} style={styles.tag}>
                    <Text style={styles.tagText}>{cat?.nom}</Text>
                    <TouchableOpacity onPress={() => promotionForm.toggleCategory(catId)}>
                      <Ionicons name="close" size={16} color="#fff" />
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        {/* Magasin Sélectionné */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Magasin Concerné <Text style={styles.required}>*</Text></Text>
          {magasinForm.selectedMagasin ? (
            <View style={styles.selectedMagasin}>
              <Ionicons name="storefront" size={24} color="#62397d" />
              <Text style={styles.selectedMagasinText}>
                {magasinForm.selectedMagasin.nom}
              </Text>
            </View>
          ) : (
            <Text style={styles.helperText}>
              Aucun magasin sélectionné. Créez-en un ci-dessous.
            </Text>
          )}
          
          <TouchableOpacity 
            style={styles.addMagasinButton}
            onPress={() => setShowMagasinModal(true)}
          >
            <Ionicons name="add-circle-outline" size={24} color="#62397d" />
            <Text style={styles.addMagasinText}>
              {magasinForm.myMagasins.length > 0 
                ? 'Gérer mes magasins' 
                : 'Créer mon premier magasin'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[
            styles.createButton, 
            (promotionForm.loading || !magasinForm.selectedMagasin) && styles.createButtonDisabled
          ]}
          onPress={handleCreatePromotion}
          disabled={promotionForm.loading || !magasinForm.selectedMagasin}
        >
          {promotionForm.loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.createButtonText}>Créer la Promotion</Text>
          )}
        </TouchableOpacity>
      </ScrollView>

      
      <Modal
        visible={showCategoryModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCategoryModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sélectionner des Catégories</Text>
              <TouchableOpacity onPress={() => setShowCategoryModal(false)}>
                <Ionicons name="close" size={28} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll}>
              {categoriesLoading ? (
                <ActivityIndicator size="large" color="#62397d" />
              ) : (
                categories.map(category => (
                  <TouchableOpacity
                    key={category.id}
                    style={styles.categoryItem}
                    onPress={() => promotionForm.toggleCategory(category.id)}
                  >
                    <View style={[
                      styles.checkbox,
                      promotionForm.selectedCategories.includes(category.id) && styles.checkboxActive
                    ]}>
                      {promotionForm.selectedCategories.includes(category.id) && (
                        <Ionicons name="checkmark" size={18} color="#fff" />
                      )}
                    </View>
                    <Text style={styles.categoryItemText}>{category.nom}</Text>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>

            <TouchableOpacity 
              style={styles.modalConfirmButton}
              onPress={() => setShowCategoryModal(false)}
            >
              <Text style={styles.modalConfirmText}>
                Confirmer ({promotionForm.selectedCategories.length})
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    
      <Modal
        visible={showMagasinModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMagasinModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, styles.modalContentLarge]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {magasinForm.myMagasins.length > 0 ? 'Mes Magasins' : 'Créer un Magasin'}
              </Text>
              <TouchableOpacity onPress={() => setShowMagasinModal(false)}>
                <Ionicons name="close" size={28} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalForm} showsVerticalScrollIndicator={false}>
              {/* Liste des magasins existants */}
              {magasinForm.myMagasins.length > 0 && (
                <View style={styles.magasinsList}>
                  <Text style={styles.sectionTitle}>Sélectionner :</Text>
                  {magasinForm.myMagasins.map(magasin => (
                    <TouchableOpacity
                      key={magasin.id}
                      style={[
                        styles.magasinItem,
                        magasinForm.selectedMagasin?.id === magasin.id && styles.magasinItemActive
                      ]}
                      onPress={() => {
                        magasinForm.setSelectedMagasin(magasin);
                        setShowMagasinModal(false);
                      }}
                    >
                      <Ionicons 
                        name="storefront" 
                        size={20} 
                        color={magasinForm.selectedMagasin?.id === magasin.id ? '#fff' : '#62397d'} 
                      />
                      <Text style={[
                        styles.magasinItemText,
                        magasinForm.selectedMagasin?.id === magasin.id && styles.magasinItemTextActive
                      ]}>
                        {magasin.nom}
                      </Text>
                    </TouchableOpacity>
                  ))}
                  <View style={styles.divider} />
                </View>
              )}

              {/* Formulaire nouveau magasin */}
              <Text style={styles.sectionTitle}>Créer un nouveau :</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Nom <Text style={styles.required}>*</Text></Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Mon Super Magasin"
                  value={magasinForm.magasinNom}
                  onChangeText={magasinForm.setMagasinNom}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Description</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Décrivez votre magasin..."
                  value={magasinForm.magasinDescription}
                  onChangeText={magasinForm.setMagasinDescription}
                  multiline
                  numberOfLines={3}
                />
              </View>

        
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Téléphone</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: 0612345678"
                  value={magasinForm.telephone}
                  onChangeText={magasinForm.setTelephone}
                  keyboardType="phone-pad"
                  maxLength={15}
                />
                <Text style={styles.helperText}>
                  Format: 10 chiffres sans espaces
                </Text>
              </View>

            
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Logo</Text>
                
                {magasinForm.logoPreview ? (
                  <View style={styles.logoPreviewContainer}>
                    <Image 
                      source={{ uri: magasinForm.logoPreview }} 
                      style={styles.logoPreview}
                    />
                    <TouchableOpacity 
                      style={styles.removeLogoButton}
                      onPress={magasinForm.removeLogo}
                    >
                      <Ionicons name="close-circle" size={28} color="#e74c3c" />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity 
                    style={styles.uploadButton}
                    onPress={magasinForm.pickImage}
                  >
                    <Ionicons name="cloud-upload-outline" size={32} color="#62397d" />
                    <Text style={styles.uploadButtonText}>
                      Choisir un logo
                    </Text>
                    <Text style={styles.uploadButtonSubtext}>
                      JPG, PNG (max 5MB)
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Carte */}
              <View style={styles.mapContainer}>
                <Text style={styles.label}>Localisation <Text style={styles.required}>*</Text></Text>
                <MapComponent
                  latitude={magasinForm.latitude}
                  longitude={magasinForm.longitude}
                  onLocationChange={handleLocationChange}
                />
              </View>

              <TouchableOpacity 
                style={[
                  styles.modalConfirmButton,
                  magasinForm.loading && styles.modalConfirmButtonDisabled
                ]}
                onPress={handleCreateMagasin}
                disabled={magasinForm.loading}
              >
                {magasinForm.loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.modalConfirmText}>Créer le Magasin</Text>
                )}
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}