import React, { useContext, useState } from "react";
import { PostContext } from "../context/PostContext";
import Cards from "./components/Cards"
import Pagination from "./Pagination";

const CardList = () => {
  const { posts, loading } = useContext(PostContext);

  const [page, setPage] = useState(1);

  const cardsPerPage = 6;

  const start = (page - 1) * cardsPerPage;
  const end = start + cardsPerPage;

  const currentCards = posts.slice(start, end);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <div style={{
        display: "grid",
        gridTemplateColumns:"repeat(3,1fr)",
        gap:"20px"
      }}>
        {currentCards.map(post => (
          <Cards key={post.id} post={post} />
        ))}
      </div>

      <Pagination
        page={page}
        setPage={setPage}
        total={posts.length}
        perPage={cardsPerPage}
      />
    </div>
  );
};

export default CardList;
