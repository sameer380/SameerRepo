import { useEffect, useState } from "react";
import fetchPost from "./operations";
function Post() {
	const [userPost, setUserPost] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");
	const [isSelected, setIsSelected] = useState(false);

	useEffect(() => {
		const loadPosts = async () => {
			setLoading(true);
			try {
				const data = await fetchPost();
				setUserPost(data);
			} catch (e) {
				setError(true);
				setErrorMsg(e.message || String(e));
			} finally {
				setLoading(false);
			}
		};

		loadPosts();
	}, []);

	const handleClick = (id) => {
		setIsSelected(id);
	};

	return (
		<div className="container">
			<div>{loading && <h1> API DATA Loading.. </h1>}</div>
			<div>
				{error && <h1> Error While Loading API Data..{errorMsg} </h1>}
			</div>

			<div className="posts">
				<div className="post">
					{userPost.map((ele) => (
						<div key={ele.id}>
							<h3 onClick={() => handleClick(ele.id)}>{ele.title}</h3>
							{isSelected === ele.id && <p>{ele.title}</p>}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default Post;
