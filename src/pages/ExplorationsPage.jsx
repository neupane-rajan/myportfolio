import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import { ArrowLeftIcon } from '../components/Icons';

export function ExplorationsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Explorations — ${siteData.name}`;
  }, []);

  const { heading, intro, subtext, items } = siteData.explorations;

  return (
    <article className="explorations-page">
      <header className="case-header">
        <div className="container">
          <div className="case-back">
            <Link to="/" className="text-link small-text">
              <ArrowLeftIcon />
              Back to home
            </Link>
          </div>

          <div className="grid-12">
            <div className="case-title-col">
              <h1 className="display-title">{heading}</h1>
              <p className="hero__supporting">{intro}</p>
              <p className="body-text muted-text">{subtext}</p>
            </div>
          </div>
        </div>
      </header>

      <section className="section explorations-content" aria-label="Explorations archive">
        <div className="container">
          <ol className="beyond-list">
            {items.map((item) => (
              <li key={item.index} id={item.id} className="beyond-entry">
                <div className="grid-12 beyond-row">
                  <span className="beyond-row__index">{item.index}</span>
                  <h2 className="heading-3 beyond-row__title">{item.title}</h2>
                  <p className="beyond-row__desc">{item.description}</p>
                  <span
                    className={`beyond-row__status${
                      item.books?.length ? ' beyond-row__status--active' : ''
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                {item.books?.length ? (
                  <ul className="bookshelf-grid" aria-label="Books I have read">
                    {item.books.map((book) => (
                      <li key={book.slug} className="book-card">
                        <div className="book-card__cover-frame">
                          <img
                            src={book.cover}
                            alt={`Cover of ${book.title} by ${book.author}`}
                            width="320"
                            height="480"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="book-card__cover"
                          />
                        </div>
                        <h3 className="book-card__title">{book.title}</h3>
                        <p className="book-card__author">{book.author}</p>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </article>
  );
}
