import { sortPlacesByDistance } from "../loc.js";
import ErrorPage from "./ErrorPage.jsx";
import { fetchAvailablePlaces } from "./http.js";
import Places from "./Places.jsx";

import { useEffect, useState } from "react";

export default function AvailablePlaces({ onSelectPlace }) {
    const [isFetching, setIsFetching] = useState(false);
    const [availablePlaces, setAvailablePlaces] = useState([]);
    const [error, setError] = useState();

    useEffect(() => {
        async function fetchPlaces() {
            setIsFetching(true);
            try {
                const places = await fetchAvailablePlaces();

                navigator.geolocation.getCurrentPosition((position) => {
                    const sortedPlaces = sortPlacesByDistance(
                        places,
                        position.coords.latitude,
                        position.coords.longitude
                    );
                    setAvailablePlaces(sortedPlaces);
                    setIsFetching(false);
                });
            } catch (error) {
                setError({
                    message:
                        error.message ||
                        "Could not fetch places, please try again later",
                });
                setIsFetching(false);
            }
        }

        fetchPlaces();

        //old version
        // fetch("http://localhost:3000/places")
        //     .then((response) => {
        //         return response.json();
        //     })
        //     .then((resData) => {
        //         setAvailablePlaces(resData.places);
        //     });
    }, []);

    if (error) {
        return <ErrorPage title="An error occurred!" message={error.message} />;
    }

    return (
        <Places
            title="Available Places"
            places={availablePlaces}
            isLoading={isFetching}
            loadingText="Fatching place data..."
            fallbackText="No places available."
            onSelectPlace={onSelectPlace}
        />
    );
}
