import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function MaxFeffer() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Max Feffer
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/maxFeffer.webp')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        Max Feffer é um nome bastante conhecido na região de Suzano, especialmente no meio empresarial e social. Ele é o fundador e um dos principais responsáveis pela criação e desenvolvimento do grupo Magic City, um dos maiores parques aquáticos e centros de entretenimento da região do Alto Tietê, em São Paulo. Feffer é considerado uma figura empreendedora de destaque, com forte atuação no setor de turismo e lazer, sendo a Magic City seu maior legado até hoje.
      </Text>

    </View>
  );
}
