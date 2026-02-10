import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  required: {
    color: '#e74c3c',
  },
  helperText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  selectButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectButtonText: {
    fontSize: 16,
    color: '#666',
  },
  selectedTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  tag: {
    backgroundColor: '#62397d',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tagText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  addMagasinButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#62397d',
    borderStyle: 'dashed',
    borderRadius: 10,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  addMagasinText: {
    color: '#62397d',
    fontSize: 16,
    fontWeight: '600',
  },
  createButton: {
    backgroundColor: '#62397d',
    borderRadius: 10,
    padding: 18,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 40,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalScroll: {
    maxHeight: 450,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    gap: 14,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: '#62397d',
    borderColor: '#62397d',
  },
  categoryItemText: {
    fontSize: 16,
    color: '#333',
  },
  modalConfirmButton: {
    backgroundColor: '#62397d',
    margin: 20,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    marginBottom: 80,
  },
  modalConfirmText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalForm: {
    padding: 20,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#f0e6f6',
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
    gap: 10,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#62397d',
    lineHeight: 18,
  },

    modalContentLarge: {
    maxHeight: '95%', // Plus grand pour contenir la carte
  },

  mapContainer: {
    marginVertical: 16,
  },

  helperText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontStyle: 'italic',
  },

  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0e6f6',
    padding: 12,
    borderRadius: 8,
    marginVertical: 12,
    gap: 8,
  },

  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#62397d',
    lineHeight: 18,
  },

  coordsBox: {
  marginTop: 12,
  padding: 12,
  backgroundColor: '#f3f4f6',
  borderRadius: 8,
  borderLeftWidth: 3,
  borderLeftColor: '#62397d',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
},

coordsText: {
  flex: 1,
  fontSize: 13,
  color: '#374151',
  fontWeight: '600',
  fontFamily: 'monospace', // Pour un style "code"
},

  // ✅ Styles pour téléphone
  helperText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontStyle: 'italic',
  },

  // ✅ Styles pour upload logo
  uploadButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 2,
    borderColor: '#62397d',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  uploadButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#62397d',
    marginTop: 8,
  },

  uploadButtonSubtext: {
    fontSize: 12,
    color: '#999',
  },

  logoPreviewContainer: {
    position: 'relative',
    alignSelf: 'center',
    marginVertical: 16,
  },

  logoPreview: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#62397d',
  },

  removeLogoButton: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: '#fff',
    borderRadius: 14,
  },

  mapContainer: {
    marginVertical: 16,
  },

});