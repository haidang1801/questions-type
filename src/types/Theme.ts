export interface ColorTheme {
  id: string;
  name: string;
  colors: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  };
}

export const colorThemes: ColorTheme[] = [
  {
    id: 'default',
    name: 'Default',
    colors: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#111827',
      900: '#000000'
    }
  },
  {
    id: 'apparel',
    name: 'Apparel',
    colors: {
      50: '#F8F5FF',
      100: '#F0E6FF',
      200: '#E1CCFF',
      300: '#D1B3FF',
      400: '#C299FF',
      500: '#B380FF',
      600: '#9966CC',
      700: '#7F4D99',
      800: '#663366',
      900: '#4C1A33'
    }
  },
  {
    id: 'beauty',
    name: 'Beauty & fitness',
    colors: {
      50: '#FDF2F8',
      100: '#FCE7F3',
      200: '#FBCFE8',
      300: '#F9A8D4',
      400: '#F472B6',
      500: '#EC4899',
      600: '#DB2777',
      700: '#BE185D',
      800: '#9D174D',
      900: '#831843'
    }
  },
  {
    id: 'food',
    name: 'Food & drink',
    colors: {
      50: '#FFF7ED',
      100: '#FFEDD5',
      200: '#FED7AA',
      300: '#FDBA74',
      400: '#FB923C',
      500: '#F97316',
      600: '#EA580C',
      700: '#C2410C',
      800: '#9A3412',
      900: '#7C2D12'
    }
  },
  {
    id: 'garden',
    name: 'Home & garden',
    colors: {
      50: '#F0FDF4',
      100: '#DCFCE7',
      200: '#BBF7D0',
      300: '#86EFAC',
      400: '#4ADE80',
      500: '#22C55E',
      600: '#16A34A',
      700: '#15803D',
      800: '#166534',
      900: '#14532D'
    }
  },
  {
    id: 'health',
    name: 'Health',
    colors: {
      50: '#F0FDFA',
      100: '#CCFBF1',
      200: '#99F6E4',
      300: '#5EEAD4',
      400: '#2DD4BF',
      500: '#14B8A6',
      600: '#0D9488',
      700: '#0F766E',
      800: '#115E59',
      900: '#134E4A'
    }
  },
  {
    id: 'pets',
    name: 'Pets & animals',
    colors: {
      50: '#FDF6E3',
      100: '#FBECC2',
      200: '#F7D794',
      300: '#F2C464',
      400: '#EDB042',
      500: '#E69C2A',
      600: '#D4841F',
      700: '#B86D1A',
      800: '#9C5716',
      900: '#7C4412'
    }
  },
  {
    id: 'sports',
    name: 'Sports',
    colors: {
      50: '#FEF2F2',
      100: '#FEE2E2',
      200: '#FECACA',
      300: '#FCA5A5',
      400: '#F87171',
      500: '#EF4444',
      600: '#DC2626',
      700: '#B91C1C',
      800: '#991B1B',
      900: '#7F1D1D'
    }
  },
  {
    id: 'toys',
    name: 'Toys & hobbies',
    colors: {
      50: '#EFF6FF',
      100: '#DBEAFE',
      200: '#BFDBFE',
      300: '#93C5FD',
      400: '#60A5FA',
      500: '#3B82F6',
      600: '#2563EB',
      700: '#1D4ED8',
      800: '#1E40AF',
      900: '#1E3A8A'
    }
  },
  {
    id: 'art',
    name: 'Art & entertainment',
    colors: {
      50: '#FAF5FF',
      100: '#F3E8FF',
      200: '#E9D5FF',
      300: '#D8B4FE',
      400: '#C084FC',
      500: '#A855F7',
      600: '#9333EA',
      700: '#7C3AED',
      800: '#6B21A8',
      900: '#581C87'
    }
  }
];