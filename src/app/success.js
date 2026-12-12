import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from 'react-native';
export default function SuccessScreen() {
    const { userName } = useLocalSearchParams();
    
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}> ✅</Text>
            <Text style={styles.greeting}>Hello, {userName}!</Text>
            <Text style={styles.subtitle}>Your account has been successfully created.</Text>

        </View>
        
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emoji: {
        fontSize: 60,
        marginBottom: 20,
    },
    greeting: {
        fontSize: 28,
        fontWeight: 'bold',
        color:'green',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color:'#555',
        textAlign: 'center',
        marginBottom: 20,
    },
        
    

});