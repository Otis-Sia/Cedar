// Example: Searching for "London" using Open-Meteo
const searchQuery = 'London';
// Using URLSearchParams to safely encode the query parameters
const params = new URLSearchParams({
    name: searchQuery,
    count: 5,         // Max number of results to return
    language: 'en',
    format: 'json'
});

const url = `https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`;

async function searchCity() {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        
        // The API returns an object with a "results" array
        if (data.results && data.results.length > 0) {
            console.log('Top match:', data.results[0].name, '-', data.results[0].country);
            console.log('\n--- Full Top 3 Results ---');
            console.log(JSON.stringify(data.results.slice(0, 3), null, 2));
        } else {
            console.log('No cities found.');
        }

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

searchCity();
