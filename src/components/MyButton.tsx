import {
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

export default function MyButton({ title, onPress, emoji }) {
  return (
    <TouchableOpacity
      style={styles.btn}
      onPress={onPress}
    >
      <Text style={styles.btnText}>{title}</Text>
      <Text style={styles.emojiText}>{emoji}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#caeb25',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent:'center',
    margin: 10,
    height:40,
    width:200,
  },
  contentContainer: {
    alignItems: 'center',      // Centers horizontally
    justifyContent: 'center',  // Centers vertically
  },

  btnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    
  },
  emojiText: {
    fontSize: 12,              
  },
});