export default function Message({ title, children, action, image = '/images/sin-resultados.svg' }) {
  return (
    <section className="message">
      <img src={image} alt="" width="240" height="180" />
      <h1>{title}</h1>
      <p>{children}</p>
      {action}
    </section>
  );
}
