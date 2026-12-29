export default function Message({ title, children, action }) {
  return (
    <section className="message">
      <h1>{title}</h1>
      <p>{children}</p>
      {action}
    </section>
  );
}
