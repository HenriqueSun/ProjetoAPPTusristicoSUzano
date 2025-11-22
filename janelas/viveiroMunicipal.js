import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function ViveiroMunicipal() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Viveiro Municipal
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/viveiroMunicipal.jpg')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        O Viveiro Municipal de Suzano é um importante espaço de preservação ambiental e educação ecológica na cidade. Localizado em uma área de fácil acesso, o viveiro é um ponto turístico e de lazer para moradores e visitantes, além de desempenhar um papel fundamental na conservação da flora local e no cultivo de espécies nativas.
      </Text>

    </View>
  );
}
