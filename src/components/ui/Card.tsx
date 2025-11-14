import { Link } from "react-router-dom";

interface CardProps {
  readonly id: number;
  readonly date: string;
  readonly lastname: string;
  readonly title: string;
  readonly description: string;
  readonly categories: string[];
}

export default function Card({
  id,
  date,
  lastname,
  title,
  description,
  categories,
}: CardProps) {
  return (
    <Link to={`/post/${id}`} className="card">
      <div className="card__container">
        <img className="card__image" src="/post-image.jpg" alt="Post" />

        <div className="card__body">
          <div className="card__meta">
            {date}
            <div className="card__dot"></div>
            {lastname}
          </div>

          <div className="card__content">
            <h2 className="card__title">{title}</h2>
            <p className="card__description">{description}</p>
          </div>

          <div className="card__tags">
            {categories.map((category) => (
              <div key={category} className="card__tag">
                {category}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
