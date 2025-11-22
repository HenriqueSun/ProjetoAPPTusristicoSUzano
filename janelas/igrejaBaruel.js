import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function IgrejaBaruel() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Igreja Baruel
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/igrejaBaruel.jpg')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        A Igreja Baruel, localizada em Suzano, São Paulo, é um importante marco histórico e cultural da cidade. Com um ambiente acolhedor e uma arquitetura de características simples, mas marcantes, essa igreja tem grande relevância para a comunidade local, sendo um ponto de referência tanto religioso quanto turístico.
      </Text>

    </View>
  );
}
