import { View, Text, Image} from 'react-native';
import mascara from '../css/estilo';

export default function FazendaUniversitaria() {
  return (
    <View style={mascara.fundo}>

      <Text style={mascara.titulo}>
        Fazenda Universitária
      </Text>

      <View style={mascara.containerimg}>
        <Image
          source={require('../img/fazendaUniversitaria.jpg')}
          style={mascara.img}
        />
      </View>
      

      <Text style={mascara.textoElegante}>
        A Fazenda Universitária, localizada na Estrada dos Fernandes, em Suzano (SP), é um espaço multifuncional que se consolidou como um dos principais pontos de lazer e cultura na região. Com uma área total de mais de 200 mil m², o local conta com infraestrutura robusta, cerca de 2 mil vagas de estacionamento e capacidade para receber até 4 mil pessoas por evento.
      </Text>

    </View>
  );
}
