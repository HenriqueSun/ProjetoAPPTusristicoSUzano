import { StyleSheet } from 'react-native';

const mascara = StyleSheet.create({

  fundo: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
    justifyContent: 'center',
  },

  menuBotao: {
    width: '100%',
    backgroundColor: '#3498db',
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },

  menuTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  titulo: {
    marginTop: 10,
    marginBottom: 20,
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },

  containerimg: {
    width: 350,
    height: 250,
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    marginBottom: 20,
    alignSelf: 'center',
  },

  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  texto: {
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
    color: '#444',
    paddingHorizontal: 10,
  },

  textoElegante: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'justify',
    color: '#333',
    marginTop: 10,
    paddingHorizontal: 15,

    backgroundColor: '#ffffffcc',
    padding: 12,
    borderRadius: 12,

    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },

  tituloHome: {
  fontSize: 28,
  fontWeight: 'bold',
  textAlign: 'center',
  color: '#2c3e50',
  marginTop: 10,
  marginBottom: 5,
},

subtituloHome: {
  fontSize: 16,
  textAlign: 'center',
  color: '#555',
  marginBottom: 25,

  paddingHorizontal: 10,
  lineHeight: 22,
},


});

export default mascara;
