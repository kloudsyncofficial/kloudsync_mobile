// Premium Design System - Next-Gen Theme

export const colors = {
  // Animated Gradient System
  gradient: {
    primary: ['#667eea', '#764ba2', '#f093fb'],
    secondary: ['#4facfe', '#00f2fe', '#43e97b'],
    dark: ['#1a1a2e', '#16213e', '#0f3460'],
    purple: ['#667eea', '#764ba2'],
    blue: ['#4facfe', '#00f2fe'],
    neon: ['#00f2fe', '#43e97b', '#4facfe'],
    ambient: ['#667eea', '#f093fb', '#4facfe', '#43e97b'],
  },

  // Core Colors
  primary: '#667eea',
  secondary: '#764ba2',
  accent: '#00f2fe',
  neonCyan: '#00f2fe',
  neonGreen: '#43e97b',
  neonPurple: '#f093fb',

  // Background System
  background: {
    dark: '#0a0a0f',
    light: '#f8f9fa',
    glass: 'rgba(255, 255, 255, 0.1)',
    glassLight: 'rgba(255, 255, 255, 0.05)',
    glassDark: 'rgba(0, 0, 0, 0.2)',
  },

  // Surface & Cards
  surface: {
    dark: '#131318',
    light: '#ffffff',
    glass: 'rgba(255, 255, 255, 0.08)',
    glassHover: 'rgba(255, 255, 255, 0.12)',
  },

  card: {
    dark: '#1a1a24',
    light: '#ffffff',
    glass: 'rgba(255, 255, 255, 0.1)',
    glow: 'rgba(102, 126, 234, 0.15)',
  },

  // Text System
  text: {
    primary: {
      dark: '#ffffff',
      light: '#1a1a1a',
    },
    secondary: {
      dark: 'rgba(255, 255, 255, 0.7)',
      light: '#666666',
    },
    tertiary: {
      dark: 'rgba(255, 255, 255, 0.5)',
      light: '#999999',
    },
    neon: '#00f2fe',
  },

  // Border System
  border: {
    dark: 'rgba(255, 255, 255, 0.1)',
    light: '#e0e0e0',
    glow: 'rgba(102, 126, 234, 0.3)',
    neon: 'rgba(0, 242, 254, 0.5)',
  },

  // Status Colors
  success: '#43e97b',
  warning: '#ffa726',
  error: '#ef5350',
  info: '#4facfe',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  '4xl': 96,
};

export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  full: 9999,
};

export const typography = {
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
  },
};

// Glassmorphism Presets
export const glass = {
  light: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  medium: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  strong: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
};

// Premium Shadows
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
  glow: {
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  neon: {
    shadowColor: '#00f2fe',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Animation Timings
export const animation = {
  timing: {
    fast: 200,
    normal: 300,
    slow: 500,
    slower: 800,
  },
  spring: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
  physics: {
    damping: 20,
    stiffness: 90,
    mass: 1,
  },
};
