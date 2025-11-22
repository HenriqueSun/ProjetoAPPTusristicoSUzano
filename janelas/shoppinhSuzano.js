import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function ShoppingSuzano() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Shopping Suzano
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/shoppingSuzano.jpg')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        O Shopping Suzano, localizado na cidade de Suzano, em São Paulo, é mais do que apenas um centro comercial — é um verdadeiro ponto turístico que atrai visitantes não apenas pela variedade de lojas e opções de entretenimento, mas também pela sua infraestrutura moderna e serviços diferenciados.

      </Text>

    </View>
  );
}
