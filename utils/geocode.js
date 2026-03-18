const expressError = require("./expressError");

const geocodeListing = async ({ location, country }) => {
    const searchText = [location, country].filter(Boolean).join(", ");
    const apiKey = process.env.GEOCODING_API_KEY;

    if (!apiKey) {
        throw new expressError(500, "Geocoding API key is missing");
    }

    const endpoint = new URL("https://maps.googleapis.com/maps/api/geocode/json");
    endpoint.searchParams.set("address", searchText);
    endpoint.searchParams.set("key", apiKey);

    const response = await fetch(endpoint);
    if (!response.ok) {
        throw new expressError(502, "Unable to reach geocoding service");
    }

    const data = await response.json();
    if (data.status === "ZERO_RESULTS" || !data.results.length) {
        throw new expressError(400, `No geocoding result found for "${searchText}"`);
    }

    if (data.status !== "OK") {
        const reason = data.error_message
            ? `${data.status}: ${data.error_message}`
            : `Geocoding failed with status ${data.status}`;
        throw new expressError(400, reason);
    }

    const result = data.results[0];
    const { lat, lng } = result.geometry.location;
    return {
        geometry: {
            type: "Point",
            coordinates: [lng, lat],
        },
        formattedAddress: result.formatted_address,
    };
};

module.exports = { geocodeListing };
