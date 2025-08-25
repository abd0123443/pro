module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./js/*.js",
    "./components/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Warmth and premium quality confidence
        primary: {
          DEFAULT: "#FFD54A", // yellow-300
          50: "#FFFBF0", // yellow-50
          100: "#FFF4D6", // yellow-100
          200: "#FFE8A3", // yellow-200
          300: "#FFD54A", // yellow-300
          400: "#FFC107", // yellow-400
          500: "#FF9800", // yellow-500
        },
        
        // Secondary Colors - Security trust and professional reliability
        secondary: {
          DEFAULT: "#0066FF", // blue-600
          50: "#EFF6FF", // blue-50
          100: "#DBEAFE", // blue-100
          200: "#BFDBFE", // blue-200
          300: "#93C5FD", // blue-300
          400: "#60A5FA", // blue-400
          500: "#3B82F6", // blue-500
          600: "#0066FF", // blue-600
          700: "#1D4ED8", // blue-700
          800: "#1E40AF", // blue-800
        },
        
        // Accent Colors - Urgent actions and emergency contact
        accent: {
          DEFAULT: "#FF6B35", // orange-500
          50: "#FFF7ED", // orange-50
          100: "#FFEDD5", // orange-100
          200: "#FED7AA", // orange-200
          300: "#FDBA74", // orange-300
          400: "#FB923C", // orange-400
          500: "#FF6B35", // orange-500
          600: "#EA580C", // orange-600
        },
        
        // Background Colors
        background: "#FAFBFC", // gray-50
        surface: "#F8F9FA", // gray-100
        
        // Text Colors
        text: {
          primary: "#1A1D23", // gray-900
          secondary: "#6B7280", // gray-500
        },
        
        // Status Colors
        success: {
          DEFAULT: "#10B981", // emerald-500
          50: "#ECFDF5", // emerald-50
          100: "#D1FAE5", // emerald-100
          500: "#10B981", // emerald-500
        },
        
        warning: {
          DEFAULT: "#F59E0B", // amber-500
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          500: "#F59E0B", // amber-500
        },
        
        error: {
          DEFAULT: "#EF4444", // red-500
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          500: "#EF4444", // red-500
        },
        
        // Border Colors
        border: {
          DEFAULT: "#E5E7EB", // gray-200
          light: "#F3F4F6", // gray-100
        },
      },
      
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        jetbrains: ['JetBrains Mono', 'monospace'],
      },
      
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      
      boxShadow: {
        'subtle': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'elevated': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
      
      transitionTimingFunction: {
        'out': 'ease-out',
      },
      
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #FFD54A 0%, #0066FF 100%)',
        'gradient-warm': 'linear-gradient(135deg, #FFD54A 0%, #FF6B35 100%)',
        'gradient-trust': 'linear-gradient(135deg, #0066FF 0%, #1D4ED8 100%)',
      },
    },
  },
  plugins: [],
}