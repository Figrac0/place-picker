import { useRef, useState, useCallback, useEffect } from "react";

import Places from "./components/Places.jsx";
import Modal from "./components/Modal.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import ErrorPage from "./components/ErrorPage.jsx";
import logoImg from "./assets/logo.png";
import AvailablePlaces from "./components/AvailablePlaces.jsx";
import { fetchUserPlaces, updateUserPlaces } from "./components/http.js";

function App() {
    const selectedPlace = useRef();

    const [userPlaces, setUserPlaces] = useState([]);

    const [modalIsOpen, setModalIsOpen] = useState(false);

    const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState();

    const [isFetching, setIsFetching] = useState(false);
    const [error, setError] = useState();

    useEffect(() => {
        async function fetchPlaces() {
            setIsFetching(true);
            try {
                const places = await fetchUserPlaces();
                setUserPlaces(places);
            } catch (error) {
                setError({
                    message: error.message || "Failed to update places",
                });
            }
            setIsFetching(false);
        }
        fetchPlaces();
    }, []);

    function handleStartRemovePlace(place) {
        setModalIsOpen(true);
        selectedPlace.current = place;
    }

    function handleStopRemovePlace() {
        setModalIsOpen(false);
    }

    async function handleSelectPlace(selectedPlace) {
        //await updateUserPlaces([selectedPlace, ...userPlaces]);

        setUserPlaces((prevPickedPlaces) => {
            if (!prevPickedPlaces) {
                prevPickedPlaces = [];
            }
            if (
                prevPickedPlaces.some((place) => place.id === selectedPlace.id)
            ) {
                return prevPickedPlaces;
            }
            return [selectedPlace, ...prevPickedPlaces];
        });

        //optimistic update
        try {
            await updateUserPlaces([selectedPlace, ...userPlaces]);
        } catch (error) {
            setUserPlaces(userPlaces);
            setErrorUpdatingPlaces({
                message: error.message || "Failed to update places",
            });
        }
    }

    const handleRemovePlace = useCallback(
        async function handleRemovePlace() {
            setUserPlaces((prevPickedPlaces) =>
                prevPickedPlaces.filter(
                    (place) => place.id !== selectedPlace.current.id
                )
            );

            try {
                await updateUserPlaces(
                    userPlaces.filter(
                        (place) => place.id !== selectedPlace.current.id
                    )
                );
            } catch (error) {
                setUserPlaces(userPlaces);
                setErrorUpdatingPlaces({
                    message: error.message || "Failed to delete places",
                });
            }

            setModalIsOpen(false);
        },
        [updateUserPlaces]
    );

    function handleError() {
        setErrorUpdatingPlaces(null);
    }

    return (
        <>
            <Modal onClose={handleError} open={errorUpdatingPlaces}>
                {errorUpdatingPlaces && (
                    <ErrorPage
                        title="An error occured"
                        message={errorUpdatingPlaces.message}
                        onConfirm={handleError}
                    />
                )}
            </Modal>

            <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
                <DeleteConfirmation
                    onCancel={handleStopRemovePlace}
                    onConfirm={handleRemovePlace}
                />
            </Modal>

            <header>
                <img src={logoImg} alt="Stylized globe" />
                <h1>PlacePicker</h1>
                <p>
                    Create your personal collection of places you would like to
                    visit or you have visited.
                </p>
            </header>
            <main>
                {error && (
                    <ErrorPage
                        title="An error occurred!"
                        message={error.message}
                    />
                )}
                {!error && (
                    <Places
                        title="I'd like to visit ..."
                        fallbackText="Select the places you would like to visit below."
                        loadingText="Fetching your places..."
                        isLoading={isFetching}
                        places={userPlaces}
                        onSelectPlace={handleStartRemovePlace}
                    />
                )}

                <AvailablePlaces onSelectPlace={handleSelectPlace} />
            </main>
        </>
    );
}

export default App;
