import * as repo from './repositorys.js';

export const createCountryService = async (data) => {
    await repo.insertCountry(data);
    return { success: true };
};