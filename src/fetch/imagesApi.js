import axios from "axios";

const ACCESS_KEY = "FLzdNZ_6cuJ8lYAsW72laOb6ZFChnB92WaIO2oh3pRg";

const axiosInstance = axios.create({
    baseURL : "https://api.unsplash.com/",
    headers : {
        Authorization : `Client-ID ${ACCESS_KEY}`
    }
});

export const fetchImagesBySearch = async (query, page = 1) => {
    const response = await axiosInstance.get("search/photos", {
        params : {
            query : query,
            per_page : 12,
            page : page,
        }
    });
    return response.data.results;
};