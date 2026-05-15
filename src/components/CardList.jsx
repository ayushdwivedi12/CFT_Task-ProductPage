import { useContext, useState } from "react";
import { PostContext } from "../context/PostContext";
import Cards from "./Cards";
import Pagination from "./Pagination";

const CardList = () => {
  const { posts, loading } = useContext(PostContext);

  const [page, setPage] = useState(1);

  const cardsPerPage = 6;

  const start = (page - 1) * cardsPerPage;
  const end = start + cardsPerPage;

  const currentCards = posts.slice(start, end);

  if (loading) {
    return (
      <h2 className="text-center text-2xl font-semibold text-slate-700">
        Loading...
      </h2>
    );
  }

  return (
    <section className="mx-auto max-w-6xl">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {currentCards.map((post) => (
          <Cards key={post.id} post={post} />
        ))}
      </div>

      <Pagination
        page={page}
        setPage={setPage}
        total={posts.length}
        perPage={cardsPerPage}
      />
    </section>
  );
};

export default CardList;
