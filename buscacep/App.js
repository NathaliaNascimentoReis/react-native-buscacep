import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
} from 'react-native';

export default function App() {
    const [cep, setCep] = useState('');
    const [endereco, setEndereco] = useState(null);
    const [loading, setLoading] = useState(false);

    async function buscarCep() {
        if (cep.length !== 8) {
            Alert.alert('CEP inválido', 'O CEP deve conter 8 dígitos.');
            return;
        }

        setEndereco(null);
        setLoading(true);

        try {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await response.json();

            if (dados.erro) {
                Alert.alert('CEP não encontrado');
                return;
            }

            setEndereco(dados);
        } catch (erro) {
            Alert.alert(
                'Erro ao buscar CEP',
                'Ocorreu um erro ao tentar buscar o CEP. Tente novamente mais tarde.',
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>📍 Busca CEP</Text>

            <TextInput
                style={styles.input}
                placeholder="Digite o CEP (apenas números)"
                value={cep}
                onChangeText={setCep}
                keyboardType="numeric"
                maxLength={8}
            />

            <TouchableOpacity style={styles.botao} onPress={buscarCep}>
                <Text style={styles.BotaoTexto}>Buscar</Text>
            </TouchableOpacity>

            {loading && (
                <ActivityIndicator size="large" color="#1565C0" style={{ marginTop: 24 }} />
            )}

            {endereco && (
                <View style={styles.resultado}>
                    <Text style={styles.item}>CEP: {endereco.cep}</Text>
                    <Text style={styles.item}>Rua: {endereco.logradouro}</Text>
                    <Text style={styles.item}>Bairro: {endereco.bairro}</Text>
                    <Text style={styles.item}>Cidade: {endereco.localidade}</Text>
                    <Text style={styles.item}>Estado: {endereco.uf}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#08111F',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 28,
    },
    titulo: {
        fontSize: 34,
        fontWeight: '800',
        color: '#F6F8FC',
        marginBottom: 28,
        letterSpacing: 0.3,
    },
    input: {
        width: '100%',
        backgroundColor: '#F7F9FC',
        borderWidth: 1,
        borderColor: '#D6DEE9',
        borderRadius: 18,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginBottom: 16,
        color: '#0F172A',
        fontSize: 16,
    },
    botao: {
        width: '100%',
        backgroundColor: '#2F6BFF',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#2F6BFF',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.28,
        shadowRadius: 18,
        elevation: 5,
    },
    BotaoTexto: {
        color: '#FFFFFF',
        fontWeight: '800',
        fontSize: 16,
        letterSpacing: 0.4,
    },
    loading: {
        marginTop: 22,
    },
    resultado: {
        marginTop: 22,
        width: '100%',
        padding: 18,
        backgroundColor: '#F7F9FC',
        borderWidth: 1,
        borderColor: '#D6DEE9',
        borderRadius: 20,
    },
    item: {
        fontSize: 15,
        color: '#1E293B',
        marginBottom: 8,
        lineHeight: 21,
    },
});
