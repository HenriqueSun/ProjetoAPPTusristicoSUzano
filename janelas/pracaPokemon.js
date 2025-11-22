import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function PracaPokemon() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Shopping Suzano
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/praçaPokemon.jpg')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        A Praça Pokémon, localizada na cidade de Suzano, se tornou um verdadeiro ponto de atração para os fãs da famosa franquia mundial. Inaugurada em 2021, essa praça temática é um verdadeiro tributo ao universo Pokémon, e logo conquistou os corações de crianças, jovens e até adultos que cresceram com os jogos, desenhos e filmes da saga.
      </Text>

    </View>
  );
}
