const { poolPromise, sql } = require('../database/db');

exports.createRoom = async (req, res) => {
    try {
        const { maxPlayers } = req.body;
        const hostID = req.user.id;
        const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();

        const pool = await poolPromise;
        const result = await pool.request()
            .input('roomCode', sql.NVarChar, roomCode)
            .input('hostID', sql.Int, hostID)
            .input('maxPlayers', sql.Int, maxPlayers || 4)
            .query('INSERT INTO GameRooms (RoomCode, HostID, MaxPlayers) OUTPUT INSERTED.RoomID VALUES (@roomCode, @hostID, @maxPlayers)');

        res.status(201).json({
            roomID: result.recordset[0].RoomID,
            roomCode,
            message: 'Room created successfully'
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.joinRoom = async (req, res) => {
    try {
        const { roomCode } = req.body;
        const pool = await poolPromise;

        const result = await pool.request()
            .input('roomCode', sql.NVarChar, roomCode)
            .query('SELECT * FROM GameRooms WHERE RoomCode = @roomCode AND Status = \'WAITING\'');

        if (result.recordset.length === 0) {
            return res.status(404).json({ message: 'Room not found or game already started' });
        }

        const room = result.recordset[0];
        res.json({
            roomID: room.RoomID,
            roomCode: room.RoomCode,
            maxPlayers: room.MaxPlayers,
            hostID: room.HostID
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getLeaderboard = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .query('SELECT TOP 10 Username, TotalWins, TotalCoins FROM Users ORDER BY TotalWins DESC');
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};
