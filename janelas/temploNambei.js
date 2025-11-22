import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function TemploNambei() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Templo Nambei
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/temploNambei.jpg')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        O Templo Nambei de Suzano é um importante centro religioso e cultural para a comunidade japonesa e para todos os moradores da região do Alto Tietê. Localizado em Suzano, o templo faz parte do japonismo e representa um elo entre a cultura japonesa e a sociedade brasileira, funcionando tanto como um espaço de culto quanto de preservação das tradições japonesas.
      </Text>

    </View>
  );
}
