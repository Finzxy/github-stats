import axios from 'axios';

const API = ('https://api.github.com/users')

// Fetching Users
export async function getUsers(username) {
    const res = await axios.get(`${API}/${username}`);
    return res.data;
}

// Fetching Repositories
export async function getRepos(username) {
    const res = await axios.get(`${API}/${username}/repos?per_page=10`)
    return res.data;
}

// Fetching Languages
export async function getLanguages(url) {
    const res = await axios.get(url);
    return res.data;
}