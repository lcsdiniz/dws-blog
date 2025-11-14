import { Link } from "react-router-dom";
import type { Category } from "../../types/category";

interface CardProps {
  readonly id: string;
  readonly date: string;
  readonly name: string;
  readonly title: string;
  readonly thumbnail: string;
  readonly content: string;
  readonly categories: Category[];
}

export default function Card({
  id,
  date,
  name,
  title,
  thumbnail,
  content,
  categories,
}: CardProps) {
  return (
    <Link to={`/post/${id}`} className="card">
      <div className="card__container">
        <img className="card__image" src={thumbnail} alt="Post" />

        <div className="card__body">
          <div className="card__meta">
            {date}
            <div className="card__dot"></div>
            {name}
          </div>

          <div className="card__content">
            <h2 className="card__title">{title}</h2>
            <p className="card__description">{content}</p>
          </div>

          <div className="card__tags">
            {categories.map((category) => (
              <div key={category.id} className="card__tag">
                {category.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
