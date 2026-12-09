export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="page-hero">
      <div className="page-lines" />
      <div className="container">
        <div className="eyebrow light">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
