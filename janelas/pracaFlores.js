import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function PracaFlores() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Praça Cidade Das Flores
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/praçaFlores.jpg')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        A Praça Cidadela das Flores, localizada em Suzano, é um espaço público que se destaca pela sua beleza e tranquilidade, sendo um local de lazer e convivência para os moradores da cidade. Embora não seja tão conhecida quanto grandes pontos turísticos ou centros comerciais de Suzano, essa praça tem seu charme particular, oferecendo um refúgio ao ar livre em meio ao ambiente urbano.
      </Text>

    </View>
  );
}
