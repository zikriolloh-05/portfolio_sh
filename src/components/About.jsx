export default function About({ profile }) {
  return (
    <section id="about" className="section">
      <div className="shell split">
        <h2 className="section__title">Обо мне</h2>
        <div className="split__body">
          <div className="prose">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {profile.facts?.length > 0 && (
            <dl className="facts">
              {profile.facts.map((f) => (
                <div key={f.label} className="facts__item">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
