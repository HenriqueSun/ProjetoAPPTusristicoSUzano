import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function TeatroArmando() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Teatro Armando
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/teatroArmando.webp')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        O Teatro Armando é um importante espaço cultural de Suzano, conhecido por sua diversidade de programação e por ser um ponto de encontro para os amantes das artes cênicas na cidade. Localizado no centro de Suzano, o teatro se destaca como um local onde a cultura local e regional ganha visibilidade, oferecendo uma plataforma para produções de teatro, música, dança e outras expressões artísticas.
      </Text>

    </View>
  );
}
