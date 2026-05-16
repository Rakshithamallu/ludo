import React from 'react';
import { View, StyleSheet } from 'react-native';
import { GLASS } from '../constants/Theme';

const GlassView = ({ children, style, ...props }) => {
    return (
        <View style={[styles.container, style]} {...props}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...GLASS,
        padding: 20,
        overflow: 'hidden',
    },
});

export default GlassView;
