export default function Loader({ children }) {
  return (
    <div className="loader" role="status">
      <span className="spinner" aria-hidden="true" />
      {children}
    </div>
  );
}
