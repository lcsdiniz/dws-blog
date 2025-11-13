import Card from "../components/ui/Card";

export default function Home() {
  return (
    <div className="bg-gray-100 py-2 px-[56px]">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-bold text-[36px]">DWS blog</h1>
        </div>

        <div>
          <span className="text-base font-bold text-gray-600">Sort by:</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-[24px]">
        <div className="col-span-1">
          <h2>Filters</h2>

          <div className="flex flex-col">
            <h3>Category</h3>
            <button>Category 1</button>
            <button>Category 2</button>
          </div>
          <div className="flex flex-col">
            <h3>Author</h3>
            <button>Author Lastname</button>
            <button>Author Lastname</button>
          </div>
        </div>

        <div className="col-span-3">
          <div className="grid grid-cols-3 gap-[24px]">
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
          </div>
        </div>
      </div>
    </div>
  );
}
