interface CardProps {
  readonly date: string;
  readonly lastname: string;
  readonly title: string;
  readonly description: string;
  readonly categories: string[];
}

export default function Card({
  date,
  lastname,
  title,
  description,
  categories,
}: CardProps) {
  return (
    <div className="max-w-[514px] rounded-[16px] bg-gray-100 shadow-[0px_3px_18.1px_0px_#5B7BC14A]">
      <img className="rounded-t-[16px]" src="cardImage.jpg" alt="Post" />

      <div className="p-[16px]">
        <div className="flex gap-[8px] items-center text-[14px] text-gray-600">
          {date}
          <div className="bg-pink-600 w-[5px] h-[5px] rounded-full"></div>{" "}
          {lastname}
        </div>

        <div className="mt-4 mb-4 max-h-[114px] overflow-hidden">
          <h2 className="text-[20px] font-bold text-navy-900 mb-2">{title}</h2>
          <p className="text-[14px] text-gray-700">
            {description}
          </p>
        </div>

        <div className="flex gap-[12px] text-xs">
          {categories.map((category) => (
            <div
              key={category}
              className="rounded-[42px] bg-gray-200 text-gray-600 font-semibold px-[12px] py-[8px]"
            >
              {category}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
