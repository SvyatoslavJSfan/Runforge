import './PlaceholderPage.css';


type PlaceholderPageProps = {
  title: string;
  description: string;
};

export const PlaceholderPage = ({
  title,
  description,
}: PlaceholderPageProps) => {
  return (
    <section className="placeholder-page">
      <header className="placeholder-page__header">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <div className="placeholder-page__content">
        <div className="placeholder-page__icon">
          <span>✦</span>
        </div>

        <h2>Coming soon</h2>

        <p>
          This section is currently under development.
          Stay tuned for updates.
        </p>
      </div>
    </section>
  );
};
