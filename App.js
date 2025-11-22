import {NavigationContainer} from '@react-navigation/native';

import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Telas = createNativeStackNavigator();

import Home from './janelas/home';
import MagicCity from './janelas/magicCity';
import ShoppingSuzano from './janelas/shoppinhSuzano';
import MaxFeffer from './janelas/maxFeffer';
import ViveiroMunicipal from './janelas/viveiroMunicipal';
import PracaPokemon from './janelas/pracaPokemon';
import PracaFlores from './janelas/pracaFlores';
import TemploNambei from './janelas/temploNambei';
import IgrejaBaruel from './janelas/igrejaBaruel';
import TeatroArmando from './janelas/teatroArmando';
import FazendaUniversitaria from './janelas/fazendaUniversitaria';


export default function App(){
  return(
    <NavigationContainer>
      <Telas.Navigator initialRouteName="Home">
        <Telas.Screen name="Home" component={Home}/>
        <Telas.Screen name="ShoppingSuzano" component={ShoppingSuzano}/>
        <Telas.Screen name="MagicCity" component={MagicCity}/>
        <Telas.Screen name="MaxFeffer" component={MaxFeffer}/>
        <Telas.Screen name="ViveiroMunicipal" component={ViveiroMunicipal}/>
        <Telas.Screen name="PracaPokemon" component={PracaPokemon}/>
        <Telas.Screen name="PracaFlores" component={PracaFlores}/>
        <Telas.Screen name="TemploNambei" component={TemploNambei}/>
        <Telas.Screen name="IgrejaBaruel" component={IgrejaBaruel}/>
        <Telas.Screen name="TeatroArmando" component={TeatroArmando}/>
        <Telas.Screen name="FazendaUniversitaria" component={FazendaUniversitaria}/>
      </Telas.Navigator>
    </NavigationContainer>
  )
}