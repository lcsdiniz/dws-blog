import Card from "../ui/Card";

export default function Posts() {
  const POSTS = [...new Array(6).keys()].map((value: number) => ({
    id: value,
    date: "Jan 20, 2024",
    lastname: "Author Lastname",
    title: value === 1 || value === 5 ? "This is the title of the article" : "This is the title of the article with two lines",
    description:
      "This is the title of the article with two lines Lorem ipsum dolor sit amet consectetur. Donec sed faucibus sit id viverra. Etiam donec feugiat tellus etiam. Nulla turpis cras leo lacus pulvinar arcu. Sed viverra mattis id vivamus sed lacus sit sagittis sit.",
    categories: ["Category 1", "Category 2"],
    }))
  
  return (
      <div className="col-span-3">
        <div className="grid grid-cols-3 gap-[24px]">
          {POSTS.map(({ id, date, lastname, title, description, categories }) => (
            <Card
              key={id}
              id={id}
              date={date}
              lastname={lastname}
              title={title}
              description={description}
              categories={categories}
            />
          ))}
        </div>
      </div>
  )
}