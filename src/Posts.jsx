import React, {useState, useEffect} from 'react'

function Post(){
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [users, setUsers] = useState([]);

  const posturl = "https://jsonplaceholder.typicode.com/posts";

  const commenturl = "https://jsonplaceholder.typicode.com/comments";

  const userurl = "https://jsonplaceholder.typicode.com/users";

  useEffect(()=>{
    fetch(posturl).then((response)=>response.json())
                  .then((data)=> setPosts(data));
    fetch(commenturl).then((response)=>response.json())
                  .then((data)=> setComments(data));
    fetch(userurl).then((response)=>response.json())
                  .then((data)=> setUsers(data));
  })

  return(
    <div className='container'>
      
      {posts.map((post)=>{
        const author = users.find((u)=> u.id === post.userId);
        const userComment = comments.find((uc)=> uc.postId === post.id);

        return(
          <div className='card'>
            <p>Author: {author? author.name : "unknown"} </p>
            <h2>{post.title}</h2>
            <p>Comments: {userComment? userComment.body : "unknown"}</p>
          </div>
        )  
      })}
      
    </div>
  )
}

export default Post