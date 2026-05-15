import { useContext } from "react";
import { PostContext } from "../context/PostContext";
import ProductImg from "../assets/Product.jpeg";

const Cards = ({ post }) => {
  const { removePost } = useContext(PostContext);

  return (
    <article className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        onClick={() => removePost(post.id)}
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-sm font-bold text-rose-500 shadow-sm transition hover:bg-rose-500 hover:text-white"
        aria-label="Remove post"
      >
        X
      </button>

      <img
        src={ProductImg}
        alt="product"
        className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
      />

      <div className="space-y-3 p-5">
        <h3 className="line-clamp-2 text-lg font-semibold capitalize leading-snug text-slate-900">
          {post.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-6 text-slate-600">
          {post.body}
        </p>
      </div>
    </article>
  );
};

export default Cards;
