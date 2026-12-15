import fetchUserPost from "./postServices";

const fetchPost = () => { 
  
    const userPost = fetchUserPost();
    return userPost

}

export default fetchPost