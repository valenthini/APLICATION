import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, Image} from 'react-native';

export default function App() {
  return (
    <>
    <View style={styles.container}>
      <Text>Título do Apple</Text>
      <StatusBar style="auto" />
      <Image source= {{uri:'https://contigo.com.br/wp-content/uploads/2024/11/viih-tube-se-nega-a-falar-com-o-pai.jpg'}}
      style = {{width: 350, height: 350,}}/>
      {/* Coment: Na função app temos o aplicativo. */}
    </View>
      <View><Button title='Direcionar' onPress={() => alert("Você clicou ;-:")} />
      <Button title='Clikzinho' onPress={() => alert("Você clicou novamente ;-;")} />    
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    color: "green",
    flex: 1,
    backgroundColor: "black",
    alignItems: 'center',
    justifyContent: '',
  },
  Button: {
    color: "yellow"
  }
});
