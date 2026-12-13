import { getCollection } from 'astro:content';

// Sort by last name, e.g. "Tim Berners-Lee" → "Berners-Lee"
// const lastName = (title: string) => title.trim().split(/\s+/).pop() ?? title;


// export async function getSortedPlayers() {
//     return (await getCollection('players')).sort((a, b) =>
//         lastName(a.data.title).localeCompare(lastName(b.data.title))
//     );
// }

// Sort by jersey number
export async function getSortedPlayers() {
    return (await getCollection('players')).sort(
        (a, b) => a.data.jerseyNum - b.data.jerseyNum
    );
}
