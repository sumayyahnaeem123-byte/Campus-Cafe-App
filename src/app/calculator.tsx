import {Link} from "expo-router";
import {Text, View, TextInput} from "react-native";
export default function myapp(){
      return(
         <View> 
            <Text>Home Screen</Text>
            <Link href='/calculator'><Text>Calulator</Text></Link>
            </View>
   )      
}