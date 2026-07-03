// caching
export function putCache(username, data) {

    localStorage.setItem (
        `github_${username}`,
        JSON.stringify({
            timestamp: Date.now(),
            data: data
        })
    );
}

export function getCache(username) {

    const cache = localStorage.getItem(`github_${username}`);
    if(!cache) return null;
    const parsed = JSON.parse(cache);
    if(Date.now() - parsed.timestamp > 3600000)
        return null;

    return parsed.data;
}