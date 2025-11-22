import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function MagicCity() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Magic City
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/magicCity.png')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        Magic City é um dos principais destinos de lazer e entretenimento de Suzano e se destaca como um dos maiores parques aquáticos da região do Alto Tietê, em São Paulo. Com uma infraestrutura moderna e diversificada, o parque é um local de diversão para todas as idades, oferecendo uma série de atrações que vão desde piscinas com toboáguas radicais até áreas para relaxamento e lazer para toda a família.
      </Text>

    </View>
  );
}
