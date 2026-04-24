//Prova 1
//Raísa Vieira Gadbem e Samara da Silva Santos
//24.04.2026

import React, {useState} from 'react';
import{
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';

export default function App(){
  //Guarda a distância digitada pelo usuário
  const [distancia, setDistancia] = useState('');
  //Guarda o consumo digitado
  const[consumo, setConsumo] = useState('');
  //Guarda o resultado final
  const [resultado, setResultado] = useState('');
  //função do botão
  const verificarImpacto = () => {
    //Verifica campos vazios
    if (distancia.trim()=== "|| consumo trim() ==="){
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }

    //converte para número
    const dist = parseFloat(distancia);
    const cons = parseFloat(consumo);

    //Valida números
    if (isNaN(dist) || isNaN(cons) || dist <= 0 || cons <= 0) {
    Alert.alert('Erro', 'Digite valores válidos.');
    return;
    }
    //Emissão do carro
    const emissaoCarro = (dist/cons) * 0.82;
    //Emissao do onibus
    const emissaoOnibus = dist * 0.03;
    //Comparação
    if (emissaoCarro > emissaoOnibus) {
      const economia = (emissaoCarro-emissaoOnibus).toFixed(2);
      setResultado(
        `O onibus é mais sustentável!Você economiza ${economia} kg de CO2.`
     );
    }else if (emissaoCarro < emissaoOnibus) {
      const economia = (emissaoOnibus-emissaoCarro).toFixed(2);
      
      setResultado(
        `O carro é mais sustentável!Você economiza ${economia} kg de CO2.`
      );
    }else {
      setResultado('As emissões são equivalentes.');
    }
  };

  return(
    <View style={styles.container}>      
    
    {/*Logo*/}
    <Image source={require('./assets/logo.png')}
    style={styles.logo}
    />
    
    {/*Titulo*/}
    <Text style={styles.titulo}>Pegada de Carbono</Text>

    {/*Campo distância*/}
    <TextInput
    style={styles.input}
     placeholder="Digite a distância (km)"
        keyboardType="numeric"
        value={distancia}
        onChangeText={setDistancia}
      />
    
    {/*Campo de consumo*/}
    <TextInput
        style={styles.input}
        placeholder="Digite o consumo (km/l)"
        keyboardType="decimal-pad"
        value={consumo}
        onChangeText={setConsumo}
      />

    {/* Botão */}
      <TouchableOpacity
        style={styles.botao}
        onPress={verificarImpacto}
      >
        <Text style={styles.textoBotao}>Verificar Impacto</Text>
      </TouchableOpacity>
    
    {/* Resultado */}
    <Text style={styles.resultado}>{resultado}</Text>

    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  logo: {
    width: 100,
    height: 100,
    marginBottom: 15,
    resizeMode: 'contain',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1b5e20',
    marginBottom: 20,
  },

  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#81c784',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },

  botao: {
    width: '100%',
    backgroundColor: '#43a047',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  resultado: {
    marginTop: 25,
    fontSize: 18,
    textAlign: 'center',
    color: '#1b5e20',
    fontWeight: 'bold',
  },
});
