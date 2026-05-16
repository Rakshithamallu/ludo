export const COLORS = {
    primary: '#8A2BE2', // Purple
    secondary: '#00BFFF', // Sky Blue
    background: '#F0F8FF', // Light elegant base
    surface: 'rgba(255, 255, 255, 0.4)', // Glassmorphism surface
    text: '#1E293B', // Dark text for light backgrounds
    textSecondary: '#64748B',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    
    // Ludo Colors
    red: '#FF4136',
    blue: '#0074D9',
    green: '#2ECC40',
    yellow: '#FFDC00',
    
    glassBorder: 'rgba(255, 255, 255, 0.6)',
};

export const GRADIENTS = {
    background: ['#E6E6FA', '#00BFFF', '#FFFFFF'], // Purple -> Blue -> White
    cardBlue: ['#00BFFF', '#00FFFF'], // 2 Players
    cardGreen: ['#2ECC40', '#10B981'], // 3 Players
    cardOrange: ['#F59E0B', '#FFDC00'], // 4 Players
    cardPurple: ['#8A2BE2', '#FF6584'], // Play vs AI
    loginButton: ['#8A2BE2', '#00BFFF'],
    roomCreate: ['#00BFFF', '#00FFFF'],
    roomJoin: ['#8A2BE2', '#FF6584'],
};

export const GLASS = {
    backgroundColor: COLORS.surface,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: COLORS.glassBorder,
    shadowColor: '#8A2BE2',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
};

export const FONTS = {
    bold: 'System', 
    medium: 'System',
    regular: 'System',
};
