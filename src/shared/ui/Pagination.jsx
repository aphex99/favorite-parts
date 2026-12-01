export const Pagination = ({ page, setPage, pageCount }) => {
  return (
    <nav
      className="d-flex flex-wrap align-items-center justify-content-center gap-2 mt-3"
      aria-label="Manufacturer list pagination"
    >
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Предыдущая
      </button>
      <span className="small text-body-secondary">
        Страница {page} из {pageCount}
      </span>
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        disabled={page === pageCount}
        onClick={() => setPage(page + 1)}
      >
        Следующая
      </button>
    </nav>
  );
};
