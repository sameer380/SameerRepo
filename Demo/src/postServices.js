import axios from "axios";
// import process from 'dotenv'

// let BASE_URL = process.env.BASE_URL;
let BASE_URL = "https://jsonplaceholder.typicode.com";

const fetchUserPost = async (page, limit, signal) => {
	const response = await axios.get(`${BASE_URL}/posts`, {
		params: { _page: page, _limit: limit },
		signal,
	});

	return {
		posts: response.data,
		total: Number(response.headers['x-total-count']) || response.data.length,
	};
};

export default fetchUserPost;
