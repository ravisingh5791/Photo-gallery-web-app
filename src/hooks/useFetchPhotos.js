import { useEffect, useState } from "react";

const PHOTOS_API_URL = "https://picsum.photos/v2/list?limit=30";
const TOTAL_PAGES_TO_CHECK = 3;
const TOTAL_PHOTOS_TO_SHOW = 30;

function buildDisplayPhotos(photoPages) {
  const uniquePhotos = [];
  const seenPhotoIds = new Set();

  photoPages.flat().forEach((photo) => {
    if (!seenPhotoIds.has(photo.id)) {
      seenPhotoIds.add(photo.id);
      uniquePhotos.push(photo);
    }
  });

  const selectedPhotos = [];
  const seenAuthors = new Set();

  uniquePhotos.forEach((photo) => {
    if (
      selectedPhotos.length < TOTAL_PHOTOS_TO_SHOW &&
      !seenAuthors.has(photo.author)
    ) {
      seenAuthors.add(photo.author);
      selectedPhotos.push(photo);
    }
  });

  uniquePhotos.forEach((photo) => {
    if (selectedPhotos.length < TOTAL_PHOTOS_TO_SHOW) {
      const alreadySelected = selectedPhotos.some(
        (selectedPhoto) => selectedPhoto.id === photo.id,
      );

      if (!alreadySelected) {
        selectedPhotos.push(photo);
      }
    }
  });

  return selectedPhotos;
}

export function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPhotos() {
      try {
        setLoading(true);
        setError("");

        const responses = await Promise.all(
          Array.from({ length: TOTAL_PAGES_TO_CHECK }, (_, index) =>
            fetch(`${PHOTOS_API_URL}&page=${index + 1}`, {
              signal: controller.signal,
            }),
          ),
        );

        const hasFailedResponse = responses.some((response) => !response.ok);

        if (hasFailedResponse) {
          throw new Error("Failed to fetch photos. Please try again.");
        }

        const data = await Promise.all(
          responses.map((response) => response.json()),
        );

        setPhotos(buildDisplayPhotos(data));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong while fetching photos.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPhotos();

    return () => controller.abort();
  }, []);

  return { photos, loading, error };
}
