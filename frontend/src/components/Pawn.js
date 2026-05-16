import React, { useEffect, useRef } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    withSpring,
    withRepeat,
    withSequence,
    withTiming,
    Easing
} from 'react-native-reanimated';

const Pawn = ({ color, position, index, cellSize, onPress, isSelectable }) => {
    const x = useSharedValue(position[1] * cellSize);
    const y = useSharedValue(position[0] * cellSize);
    const scale = useSharedValue(1);
    
    // To detect jumps (like being killed) vs normal moves
    const prevPos = useRef(position);

    useEffect(() => {
        const newX = position[1] * cellSize;
        const newY = position[0] * cellSize;

        // If it's a single step or home jump, use spring
        // If it's a multi-step move, we could do more complex animation here
        // For now, let's stick to a very smooth spring which looks good,
        // but we'll add a little "hop" effect (scale up/down) during movement.
        
        x.value = withTiming(newX, { duration: 300, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
        y.value = withTiming(newY, { duration: 300, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
        
        // Hop effect
        scale.value = withSequence(
            withTiming(1.3, { duration: 150 }),
            withTiming(1.0, { duration: 150 })
        );

        prevPos.current = position;
    }, [position, cellSize]);

    useEffect(() => {
        if (isSelectable) {
            scale.value = withRepeat(
                withSequence(
                    withTiming(1.15, { duration: 400 }),
                    withTiming(1.0, { duration: 400 })
                ),
                -1,
                true
            );
        } else {
            // Only reset if not currently animating a move
            if (scale.value !== 1.3) {
                scale.value = withSpring(1);
            }
        }
    }, [isSelectable]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateX: x.value },
                { translateY: y.value },
                { scale: scale.value }
            ],
            zIndex: isSelectable ? 100 : 10 + (index || 0)
        };
    });

    return (
        <Animated.View style={[styles.pawnContainer, animatedStyle]}>
            <TouchableOpacity 
                activeOpacity={0.8} 
                onPress={onPress}
                disabled={!isSelectable}
                style={[
                    styles.pawn, 
                    { backgroundColor: color },
                    isSelectable && styles.selectablePawn
                ]}
            >
                <Animated.View style={styles.pawnInner} />
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    pawnContainer: {
        position: 'absolute',
        width: 34,
        height: 34,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pawn: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.9)',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pawnInner: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: 'rgba(255,255,255,0.4)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.8)',
    },
    selectablePawn: {
        borderColor: '#fff',
        borderWidth: 3,
        shadowColor: '#fff',
        shadowRadius: 15,
        shadowOpacity: 1,
        elevation: 15,
    }
});

export default Pawn;
