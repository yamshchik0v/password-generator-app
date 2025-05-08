async function useFetch(url: ) {
 return await fetch(url).then(res => res.json().catch(err => console.error(err.message)))
}

