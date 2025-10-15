# 🪝 Custom React Hooks Practice

This project demonstrates practical usage of **custom React hooks** to handle data fetching, state management, and reusable logic separation in a React application.

---

## 🔍 `useFetch` Hook

A reusable custom hook for asynchronous data fetching.

### **Features**
- Manages **loading**, **error**, and **data** states.
- Accepts a **fetch function** and an **initial value**.
- Automatically fetches data when the component mounts.
- Supports manual data updates via the returned `setFetchedData`.

### **Usage Example**
```js
const {
  isFetching,
  error,
  fetchedData: userPlaces,
  setFetchedData: setUserPlaces,
} = useFetch(fetchUserPlaces, []);
```
## 🧩 Integration Examples

### **App Component**

The `useFetch` hook is used to load and update the list of user-selected places:

- Fetches user places from an API.  
- Handles adding/removing places with optimistic UI updates.  
- Displays errors through modal components.

---

### **AvailablePlaces Component**

The hook is reused to:

- Fetch and sort available places by distance.  
- Display loading and error states dynamically.

```js
const {
  isFetching,
  error,
  fetchedData: availablePlaces,
} = useFetch(fetchSortedPlaces, []);
```
---

### **⚙️ Core Hook Logic**
```js
export function useFetch(FetchFn, initialValue) {
  const [isFetching, setIsFetching] = useState();
  const [error, setError] = useState();
  const [fetchedData, setFetchedData] = useState(initialValue);

  useEffect(() => {
    async function fetchData() {
      setIsFetching(true);
      try {
        const data = await FetchFn();
        setFetchedData(data);
      } catch (error) {
        setError({ message: error.message || "Failed to fetch data." });
      }
      setIsFetching(false);
    }
    fetchData();
  }, [FetchFn]);

  return { isFetching, fetchedData, error, setFetchedData };
}
```
