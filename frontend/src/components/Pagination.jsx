const Pagination = ({ total, page, setPage }) => {
  const pages = Math.ceil(total / 5);

  return (
    <div className="flex flex-row  mt-4 gap-2">
      {[...Array(pages).keys()].map((num) => (
        <button
          key={num}
          onClick={() => setPage(num + 1)}
          className={`px-3 py-1 rounded ${
            page === num + 1
              ? "bg-blue-600 text-white"
              : "bg-gray-300"
          }`}
        >
          {num + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
