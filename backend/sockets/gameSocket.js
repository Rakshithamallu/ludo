const games = {}; 

module.exports = (io) => {
    io.on('connection', (socket) => {
        
        socket.on('joinRoom', ({ roomCode, user }) => {
            socket.join(roomCode);
            
            if (!games[roomCode]) {
                games[roomCode] = {
                    roomCode,
                    players: [],
                    status: 'WAITING',
                    turn: 0,
                    diceValue: null,
                    hasRolled: false, // NEW: Track if player has already rolled
                    consecutiveSixes: 0,
                    pawnPositions: {},
                    winners: []
                };
            }

            const playerExists = games[roomCode].players.find(p => p.id === user.id);
            if (!playerExists && games[roomCode].players.length < 4) {
                games[roomCode].players.push({
                    id: user.id,
                    username: user.username,
                    socketId: socket.id,
                    color: ['red', 'green', 'yellow', 'blue'][games[roomCode].players.length]
                });
                
                games[roomCode].pawnPositions[user.id] = [-1, -1, -1, -1];
            }

            io.to(roomCode).emit('roomData', games[roomCode]);
        });

        socket.on('startGame', (roomCode) => {
            if (games[roomCode]) {
                games[roomCode].status = 'IN_PROGRESS';
                io.to(roomCode).emit('gameStarted', games[roomCode]);
            }
        });

        socket.on('rollDice', (roomCode) => {
            const game = games[roomCode];
            if (!game || game.status !== 'IN_PROGRESS') return;
            
            // PREVENT DOUBLE ROLLING
            if (game.hasRolled) return;

            const roll = Math.floor(Math.random() * 6) + 1;
            game.diceValue = roll;
            game.hasRolled = true; // MARK AS ROLLED

            // 3 Sixes Penalty
            if (roll === 6) {
                game.consecutiveSixes++;
                if (game.consecutiveSixes === 3) {
                    game.diceValue = null;
                    game.hasRolled = false;
                    game.consecutiveSixes = 0;
                    game.turn = getNextTurn(game);
                    io.to(roomCode).emit('diceRolled', { roll, turn: game.turn });
                    io.to(roomCode).emit('nextTurn', { turn: game.turn, message: '3 Sixes! Penalty.' });
                    return;
                }
            } else {
                game.consecutiveSixes = 0;
            }

            // Check Possible Moves
            const userId = game.players[game.turn].id;
            const possibleMoves = game.pawnPositions[userId].some(pos => {
                if (pos === -1 && roll === 6) return true;
                if (pos >= 0 && pos + roll <= 57) return true;
                return false;
            });

            io.to(roomCode).emit('diceRolled', { roll, turn: game.turn });

            // If no moves possible, change turn automatically
            if (!possibleMoves) {
                setTimeout(() => {
                    game.turn = getNextTurn(game);
                    game.diceValue = null;
                    game.hasRolled = false; // RESET FOR NEXT PLAYER
                    io.to(roomCode).emit('nextTurn', { turn: game.turn });
                }, 1500);
            }
        });

        socket.on('movePawn', ({ roomCode, pawnIndex }) => {
            const game = games[roomCode];
            if (!game || game.diceValue === null || !game.hasRolled) return;

            const currentPlayer = game.players[game.turn];
            const userId = currentPlayer.id;
            const roll = game.diceValue;
            let currentPos = game.pawnPositions[userId][pawnIndex];
            let nextPos = currentPos;

            if (currentPos === -1) {
                if (roll === 6) nextPos = 0;
                else return;
            } else {
                if (currentPos + roll > 57) return; 
                nextPos += roll;
            }

            game.pawnPositions[userId][pawnIndex] = nextPos;
            let hasKilled = false;

            if (nextPos >= 0 && nextPos < 52) {
                const isSafe = [0, 8, 13, 21, 26, 34, 39, 47].includes(nextPos);
                if (!isSafe) {
                    Object.keys(game.pawnPositions).forEach(otherUserId => {
                        if (otherUserId == userId) return;
                        game.pawnPositions[otherUserId].forEach((otherPos, otherIdx) => {
                            if (otherPos >= 0 && otherPos < 52) {
                                const myAbs = (getStartIdx(game, userId) + nextPos) % 52;
                                const otherAbs = (getStartIdx(game, otherUserId) + otherPos) % 52;
                                if (myAbs === otherAbs) {
                                    game.pawnPositions[otherUserId][otherIdx] = -1;
                                    hasKilled = true;
                                    io.to(roomCode).emit('pawnKilled', { userId: otherUserId, pawnIndex: otherIdx });
                                }
                            }
                        });
                    });
                }
            }

            io.to(roomCode).emit('pawnMoved', {
                userId,
                pawnIndex,
                newPosition: nextPos,
                pawnPositions: game.pawnPositions
            });

            if (game.pawnPositions[userId].every(p => p === 57)) {
                if (!game.winners.includes(userId)) {
                    game.winners.push(userId);
                    io.to(roomCode).emit('playerWon', { userId, rank: game.winners.length });
                    if (game.winners.length === game.players.length - 1) {
                        game.status = 'COMPLETED';
                        io.to(roomCode).emit('gameFinished', { winners: game.winners });
                        return;
                    }
                }
            }

            // RESET hasRolled AFTER MOVE
            game.hasRolled = false;

            if (roll === 6 || hasKilled || nextPos === 57) {
                game.diceValue = null;
                io.to(roomCode).emit('nextTurn', { turn: game.turn, extra: true });
            } else {
                game.turn = getNextTurn(game);
                game.diceValue = null;
                io.to(roomCode).emit('nextTurn', { turn: game.turn });
            }
        });
    });
};

function getNextTurn(game) {
    let next = (game.turn + 1) % game.players.length;
    while (game.winners.includes(game.players[next].id)) {
        next = (next + 1) % game.players.length;
    }
    return next;
}

function getStartIdx(game, userId) {
    const player = game.players.find(p => p.id == userId);
    const colors = { red: 0, green: 13, yellow: 26, blue: 39 };
    return colors[player.color];
}
