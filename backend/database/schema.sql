/*
  Ludo Multiplayer Database Schema (MSSQL)
*/

CREATE DATABASE rakshitha_DB;
GO

USE rakshitha_DB;
GO

-- Users Table
CREATE TABLE Users (
    UserID INT PRIMARY KEY IDENTITY(1,1),
    Username NVARCHAR(50) UNIQUE NOT NULL,
    Email NVARCHAR(100) UNIQUE NOT NULL,
    PasswordHash NVARCHAR(MAX) NOT NULL,
    ProfilePic NVARCHAR(MAX),
    TotalCoins INT DEFAULT 1000,
    TotalWins INT DEFAULT 0,
    TotalGames INT DEFAULT 0,
    CreatedAt DATETIME DEFAULT GETDATE(),
    LastLogin DATETIME
);

-- Game Rooms Table
CREATE TABLE GameRooms (
    RoomID INT PRIMARY KEY IDENTITY(1,1),
    RoomCode NVARCHAR(10) UNIQUE NOT NULL,
    HostID INT FOREIGN KEY REFERENCES Users(UserID),
    MaxPlayers INT DEFAULT 4,
    Status NVARCHAR(20) DEFAULT 'WAITING', -- WAITING, IN_PROGRESS, COMPLETED
    CreatedAt DATETIME DEFAULT GETDATE()
);

-- Match History
CREATE TABLE MatchHistory (
    MatchID INT PRIMARY KEY IDENTITY(1,1),
    RoomID INT FOREIGN KEY REFERENCES GameRooms(RoomID),
    WinnerID INT FOREIGN KEY REFERENCES Users(UserID),
    StartedAt DATETIME,
    EndedAt DATETIME,
    GameMode NVARCHAR(20) -- 2 PLAYER, 4 PLAYER
);

-- Match Players (Mapping Users to Matches)
CREATE TABLE MatchPlayers (
    MatchID INT FOREIGN KEY REFERENCES MatchHistory(MatchID),
    UserID INT FOREIGN KEY REFERENCES Users(UserID),
    Position INT, -- 1, 2, 3, 4
    Score INT DEFAULT 0,
    PRIMARY KEY (MatchID, UserID)
);

-- Wallet/Transactions
CREATE TABLE Transactions (
    TransactionID INT PRIMARY KEY IDENTITY(1,1),
    UserID INT FOREIGN KEY REFERENCES Users(UserID),
    Amount INT NOT NULL,
    Type NVARCHAR(20), -- WIN, LOSS, REWARD, BET
    Description NVARCHAR(MAX),
    CreatedAt DATETIME DEFAULT GETDATE()
);

-- Friend Requests
CREATE TABLE FriendRequests (
    RequestID INT PRIMARY KEY IDENTITY(1,1),
    SenderID INT FOREIGN KEY REFERENCES Users(UserID),
    ReceiverID INT FOREIGN KEY REFERENCES Users(UserID),
    Status NVARCHAR(20) DEFAULT 'PENDING', -- PENDING, ACCEPTED, REJECTED
    CreatedAt DATETIME DEFAULT GETDATE()
);

-- Leaderboard View (Optional)
-- We can query Users table sorted by wins or coins.
