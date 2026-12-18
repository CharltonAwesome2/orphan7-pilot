// Central place to decide where data comes from.
// Values: 'mock' | 'live'
export const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || 'mock';

export const isMock = DATA_SOURCE === 'mock';
export const isLive = DATA_SOURCE === 'live';