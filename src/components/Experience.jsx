// Опыт — это настоящая последовательность во времени, поэтому здесь — шкала.
export default function Experience({ items }) {
  return (
    <section id="experience" className="section">
      <div className="shell split">
        <h2 className="section__title">Опыт работы</h2>
        <ol className="timeline split__body">
          {items.map((job) => (
            <li key={job.company + job.period} className={`timeline__item${job.current ? ' is-current' : ''}`}>
              <p className="timeline__period">
                {job.period}
                {job.current && <span className="badge">Сейчас</span>}
              </p>
              <h3 className="timeline__company">{job.company}</h3>
              <p className="timeline__role">{job.role}</p>
              <p className="timeline__meta">{job.meta}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
