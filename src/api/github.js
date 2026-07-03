import { getUsers, getRepos, getLanguages } from './api.js';
import { putCache, getCache } from './cache.js';

export async function Users(username) {

    // use cache
    const cachedData = getCache(username);
    if (cachedData) {
        return cachedData;
    };
    // fetching new data
    const user = await getUsers(username);
    putCache(username, user);
    return user;
}
