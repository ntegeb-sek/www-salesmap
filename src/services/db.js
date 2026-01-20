import { MOCK_OUTLETS, SECTORS } from '../utils/data';

const DB_KEY = 'wwl_dashboard_db_v1';

export const db = {
    // Initialize DB with mock data if empty
    init: () => {
        const existing = localStorage.getItem(DB_KEY);
        if (!existing) {
            const initialData = {
                outlets: MOCK_OUTLETS,
                territories: [],
                lastUpdated: new Date().toISOString()
            };
            localStorage.setItem(DB_KEY, JSON.stringify(initialData));
        }
    },

    getOutlets: () => {
        const data = JSON.parse(localStorage.getItem(DB_KEY));
        return data?.outlets || [];
    },

    updateOutlet: (updatedOutlet) => {
        const data = JSON.parse(localStorage.getItem(DB_KEY));
        const index = data.outlets.findIndex(o => o.id === updatedOutlet.id);

        if (index !== -1) {
            data.outlets[index] = updatedOutlet;
            data.lastUpdated = new Date().toISOString();
            localStorage.setItem(DB_KEY, JSON.stringify(data));
            return true;
        }
        return false;
    },

    saveTerritory: (territory) => {
        const data = JSON.parse(localStorage.getItem(DB_KEY));
        data.territories.push(territory);
        localStorage.setItem(DB_KEY, JSON.stringify(data));
    },

    reset: () => {
        localStorage.removeItem(DB_KEY);
        window.location.reload();
    }
};
