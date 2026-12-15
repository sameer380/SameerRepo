import { useEffect, useState } from "react";
import fetchPost from "./operations";
function Post() {
	const [userPost, setUserPost] = useState([]);
	const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [errorMsg, setErrorMsg] = useState(false);

	const [isSelected, setIsSelected] = useState(false);

    useEffect(() => {
        try {
            fetchPost().then((data) => {
                setUserPost(data);
            });
        } catch (e) {
            setError(true)
            setErrorMsg(e)
            
        }
        finally { 
   setLoading(false);
        }
		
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
						{userPost &&
							userPost.map((ele) => {
								return (
									<div>
										<h3
											onClick={() => {
												handleClick(ele.id);
											}}
										>
											{" "}
											{ele.title}{" "}
										</h3>
										{isSelected === ele.id && <p>{ele.title}</p>}
									</div>
								);
							})}
					</div>
				</div>
			</div>
		);
}

export default Post;
