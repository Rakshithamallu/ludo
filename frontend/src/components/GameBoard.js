import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../constants/Theme';
import Pawn from './Pawn';
import { TRACK_PATH, HOME_STRETCH, BASE_POSITIONS, START_INDICES } from '../utils/ludoPath';
import { Star } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const BOARD_SIZE = Math.min(width - 40, 500);
const CELL_SIZE = BOARD_SIZE / 15;

const SAFE_INDICES = [0, 8, 13, 21, 26, 34, 39, 47];

const GameBoard = ({ pawnPositions, players, onPawnPress, diceValue, currentTurn, currentUserId }) => {
    
    const getSafeCellCoords = () => {
        return SAFE_INDICES.map(idx => TRACK_PATH[idx]);
    };
    
    const getPawnCoord = (userId, pawnIndex, pos) => {
        const player = players?.find(p => p.id === userId);
        if (!player) return [0, 0];
        
        const color = player.color; // 'red', 'green', etc.

        // -1: In Base
        if (pos === -1) {
            return BASE_POSITIONS[color][pawnIndex];
        }

        // 58: Finished
        if (pos === 58) {
            return [7, 7]; // Center
        }

        // 52-57: Home Stretch
        if (pos >= 52) {
            return HOME_STRETCH[color][pos - 52];
        }

        // 0-51: Main Track
        // Need to calculate relative to color's start
        const startIdx = START_INDICES[color];
        const actualIdx = (startIdx + pos) % 52;
        return TRACK_PATH[actualIdx];
    };

    const isPawnSelectable = (userId, pawnIndex, pos) => {
        if (userId !== currentUserId) return false;
        if (!diceValue) return false;
        
        // Classic Ludo rules for selection:
        // 1. If in home, need a 6
        if (pos === -1 && diceValue === 6) return true;
        // 2. If on track, can move if pos + diceValue <= 57
        if (pos >= 0 && pos + diceValue <= 57) return true;
        
        return false;
    };

    const renderTrack = (rowStart, colStart, rows, cols, color = '#fff') => {
        let cells = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                cells.push(
                    <View 
                        key={`${rowStart+r}-${colStart+c}`}
                        style={[
                            styles.cell,
                            { 
                                top: (rowStart + r) * CELL_SIZE, 
                                left: (colStart + c) * CELL_SIZE,
                                backgroundColor: color
                            }
                        ]}
                    />
                );
            }
        }
        return cells;
    };

    return (
        <View style={styles.board}>
            {/* Background & Grid */}
            <View style={[styles.section, styles.redSection]}><View style={styles.innerHome} /></View>
            <View style={[styles.section, styles.greenSection]}><View style={styles.innerHome} /></View>
            <View style={[styles.section, styles.blueSection]}><View style={styles.innerHome} /></View>
            <View style={[styles.section, styles.yellowSection]}><View style={styles.innerHome} /></View>
            <View style={styles.center} />

            {renderTrack(6, 0, 3, 6)}
            {renderTrack(6, 9, 3, 6)}
            {renderTrack(0, 6, 6, 3)}
            {renderTrack(9, 6, 6, 3)}

            {/* Home Stretches */}
            {HOME_STRETCH.red.slice(0, 5).map((pos, i) => <View key={`hr-${i}`} style={[styles.cell, { top: pos[0]*CELL_SIZE, left: pos[1]*CELL_SIZE, backgroundColor: COLORS.red, opacity: 0.3 }]} />)}
            {HOME_STRETCH.green.slice(0, 5).map((pos, i) => <View key={`hg-${i}`} style={[styles.cell, { top: pos[0]*CELL_SIZE, left: pos[1]*CELL_SIZE, backgroundColor: COLORS.green, opacity: 0.3 }]} />)}
            {HOME_STRETCH.yellow.slice(0, 5).map((pos, i) => <View key={`hy-${i}`} style={[styles.cell, { top: pos[0]*CELL_SIZE, left: pos[1]*CELL_SIZE, backgroundColor: COLORS.yellow, opacity: 0.3 }]} />)}
            {HOME_STRETCH.blue.slice(0, 5).map((pos, i) => <View key={`hb-${i}`} style={[styles.cell, { top: pos[0]*CELL_SIZE, left: pos[1]*CELL_SIZE, backgroundColor: COLORS.blue, opacity: 0.3 }]} />)}

            {/* Star Markers for Safe Zones */}
            {getSafeCellCoords().map((coord, i) => (
                <View key={`star-${i}`} style={[styles.cell, { top: coord[0]*CELL_SIZE, left: coord[1]*CELL_SIZE, justifyContent: 'center', alignItems: 'center' }]}>
                    <Star size={CELL_SIZE * 0.8} color="#ddd" fill="#ddd" />
                </View>
            ))}

            {/* Pawns */}
            {players?.map(player => (
                pawnPositions?.[player.id]?.map((pos, idx) => (
                    <Pawn 
                        key={`${player.id}-${idx}`}
                        color={player.color}
                        position={getPawnCoord(player.id, idx, pos)}
                        cellSize={CELL_SIZE}
                        isSelectable={isPawnSelectable(player.id, idx, pos)}
                        onPress={() => onPawnPress(idx)}
                    />
                ))
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    board: {
        width: BOARD_SIZE,
        height: BOARD_SIZE,
        backgroundColor: 'rgba(255,255,255,0.85)',
        borderWidth: 0,
        borderRadius: 12,
        shadowColor: '#8A2BE2',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
        position: 'relative',
        alignSelf: 'center',
    },
    section: {
        width: CELL_SIZE * 6,
        height: CELL_SIZE * 6,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerHome: {
        width: '70%',
        height: '70%',
        backgroundColor: 'rgba(255,255,255,0.7)',
        borderRadius: 16,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.9)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    redSection: { top: 0, left: 0, backgroundColor: COLORS.red },
    greenSection: { top: 0, right: 0, backgroundColor: COLORS.green },
    blueSection: { bottom: 0, left: 0, backgroundColor: COLORS.blue },
    yellowSection: { bottom: 0, right: 0, backgroundColor: COLORS.yellow },
    center: {
        width: CELL_SIZE * 3,
        height: CELL_SIZE * 3,
        position: 'absolute',
        top: CELL_SIZE * 6,
        left: CELL_SIZE * 6,
        backgroundColor: 'rgba(255,255,255,0.5)',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    cell: {
        width: CELL_SIZE,
        height: CELL_SIZE,
        borderWidth: 0.5,
        borderColor: 'rgba(0,0,0,0.1)',
        position: 'absolute',
        backgroundColor: 'rgba(255,255,255,0.4)'
    }
});

export default GameBoard;
