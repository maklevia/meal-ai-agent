export const FAMILY_ENDPOINTS = {
  current: '/family',
} as const;

export const familyKeys = {
  current: ['family', 'current'] as const,
};

export const FAMILY_QUERY_OPTIONS = {
  staleTime: Infinity,
  refetchOnMount: false,
} as const;
