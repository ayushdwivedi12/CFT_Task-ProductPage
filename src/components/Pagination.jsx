import React from "react";

const Pagination = ({ page, setPage, total, perPage }) => {
  const totalPages = Math.ceil(total / perPage);

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }
  return (
    <>
      <div style={{
        marginTop:"20px",
        display:"flex",
        justifyContent:"center",
        gap:"10px"
      }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          prev
        </button>

        {pages.map((p) => (
          <button key={p} onClick={() => setPage(p)}>
            {p}
          </button>
        ))}

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Pagination;
