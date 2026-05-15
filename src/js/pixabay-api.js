import axios from "axios";

const API_KEY = "55875706-c6fa52b10f2b0b0fddf74a165";

axios.defaults.baseURL = "https://pixabay.com/api/";

export function getImagesByQuery(query) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: "photo",
    orientation: "horizontal",
    safesearch: true,
  };

  return axios.get("", { params }).then((res) => res.data);
}