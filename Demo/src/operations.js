import fetchUserPost from "./postServices";

const fetchPost = (page, limit, signal) => fetchUserPost(page, limit, signal);

export default fetchPost
