import axios from "axios";
// import process from 'dotenv'

// let BASE_URL = process.env.BASE_URL;
let BASE_URL = "https://jsonplaceholder.typicode.com";

const fetchUserPost = async() => {
	const userPostData = await axios.get(BASE_URL + "/posts");
	return userPostData.data;
};

export default fetchUserPost;
