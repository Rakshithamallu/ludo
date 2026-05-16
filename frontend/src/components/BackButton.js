import React, { useEffect } from 'react';
import { StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    withSpring,
    withTiming
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/Theme';

const BackButton = ({ onPress, iconColor = COLORS.primary, backgroundStyle, showGlow = true }) => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    
    const scale = useSharedValue(1);
    const translateX = useSharedValue(-50);
    const opacity = useSharedValue(0);

    useEffect(() => {
        translateX.value = withSpring(0, { damping: 12, stiffness: 100 });
        opacity.value = withTiming(1, { duration: 500 });
    }, []);

    const handlePressIn = () => {
        scale.value = withSpring(0.9, { damping: 10, stiffness: 200 });
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, { damping: 10, stiffness: 200 });
    };

    const handlePress = () => {
        if (onPress) {
            onPress();
        } else if (navigation.canGoBack()) {
            navigation.goBack();
        }
    };

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: scale.value },
                { translateX: translateX.value }
            ],
            opacity: opacity.value
        };
    });

    return (
        <Animated.View style={[
            styles.container, 
            { top: Math.max(insets.top, 10) + 10 }, 
            animatedStyle
        ]} pointerEvents="box-none">
            <TouchableWithoutFeedback 
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut}
                onPress={handlePress}
            >
                <View style={[styles.buttonWrapper, showGlow && styles.glow]}>
                    <LinearGradient 
                        colors={backgroundStyle || ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)']}
                        style={styles.gradient}
                        start={{x: 0, y: 0}}
                        end={{x: 1, y: 1}}
                    >
                        <ArrowLeft color={iconColor} size={24} />
                    </LinearGradient>
                </View>
            </TouchableWithoutFeedback>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 20,
        zIndex: 9999, // Ensure it sits above everything
    },
    buttonWrapper: {
        width: 48,
        height: 48,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,1)',
    },
    glow: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
        elevation: 8,
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});

export default BackButton;
