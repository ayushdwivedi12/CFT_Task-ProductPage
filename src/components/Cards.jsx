import { useContext} from "react";
import { PostContext } from "../context/PostContext";
import ProductImg from "../assets/Product.jpeg"

const Cards = ({ post }) => {

    const {removePost} = useContext(PostContext);

  return (
    <>
      <div
       style={{
        border:"1 px solid #ddd",
        padding: "14px",
        borderRadius:"10px",
        background:"white",
        position:"relative"

       }}
      >
        <span
        onClick={()=>{
     removePost(post.id)
        }}
        style={{
          position:"absolute",
          right:"10px",
          top:"5px",
          color:"red",
          cursor:"pointer"
        }}
        >X</span>

        <h3>{post.title}</h3>
        <p>{post.body}</p>

        <img src={ProductImg}  alt="product" width="100%"/>
      </div>
    </>
  );
};

export default Cards;
