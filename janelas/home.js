import { View, Text, TouchableOpacity , ScrollView } from 'react-native';
import mascara from '../css/estilo';

export default function Home({ navigation }) {
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
      <View style={mascara.fundo}>

        <Text style={mascara.tituloHome}>
          Pontos Turísticos de Suzano
        </Text>

        <Text style={mascara.subtituloHome}>
          Lugares para poder passear — Guia Completo
        </Text>

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('ShoppingSuzano')}>
          <Text style={mascara.menuTexto}>Shopping Suzano</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('MagicCity')}>
          <Text style={mascara.menuTexto}>Parque Magic City</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('MaxFeffer')}>
          <Text style={mascara.menuTexto}>Parque Max Feffer</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('ViveiroMunicipal')}>
          <Text style={mascara.menuTexto}>Viveiro Municipal</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('PracaPokemon')}>
          <Text style={mascara.menuTexto}>Praça Pokémon</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('PracaFlores')}>
          <Text style={mascara.menuTexto}>Praça Cidade das Flores</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('TemploNambei')}>
          <Text style={mascara.menuTexto}>Templo Budista Nambei</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('IgrejaBaruel')}>
          <Text style={mascara.menuTexto}>Igreja Baruel</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('TeatroArmando')}>
          <Text style={mascara.menuTexto}>Teatro Armando de Ré</Text>
        </TouchableOpacity >

        <TouchableOpacity  style={mascara.menuBotao} onPress={() => navigation.navigate('FazendaUniversitaria')}>
          <Text style={mascara.menuTexto}>Fazenda Universitária</Text>
        </TouchableOpacity >

      </View>
    </ScrollView>
  );
}
