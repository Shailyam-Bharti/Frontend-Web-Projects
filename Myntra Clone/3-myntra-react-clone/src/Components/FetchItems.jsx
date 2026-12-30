import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;

    const controller = new AbortController();

    dispatch(fetchStatusActions.markFetchingStarted());

    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/items",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch items");
        }

        const { items } = await response.json();

        dispatch(itemsActions.addInitialItems(items));
        dispatch(fetchStatusActions.markFetchDone());

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching items:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          dispatch(fetchStatusActions.markFetchingFinished());
        }
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };

  }, [fetchStatus.fetchDone, dispatch]);

  return <></>  
};

export default FetchItems;



 