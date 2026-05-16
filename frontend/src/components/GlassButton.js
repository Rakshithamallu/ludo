import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { COLORS, GLASS } from '../constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';

const GlassButton = ({ title, onPress, style, textStyle, colors, ...props }) => {
    const Container = colors ? LinearGradient : View;
    return (
        <TouchableOpacity 
            style={[styles.buttonContainer, style]} 
            onPress={onPress}
            activeOpacity={0.7}
            {...props}
        >
            <Container 
                colors={colors || ['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']} 
                style={styles.gradient}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
            >
                <Text style={[styles.text, textStyle]}>{title}</Text>
            </Container>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    buttonContainer: {
        ...GLASS,
        padding: 0,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.8)',
    },
    gradient: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
    },
    text: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
});

export default GlassButton;
