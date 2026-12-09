export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  return (
    <nav className="pagination" aria-label="Halaman katalog">
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          className={n === page ? "active" : ""}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
    </nav>
  );
}
