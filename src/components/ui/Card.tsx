export default function Card() {
  return (
    <div className="max-w-[514px] rounded-[16px] bg-gray-100 shadow-[0px_3px_18.1px_0px_#5B7BC14A]">
      <img className="rounded-t-[16px]" src="cardImage.jpg" alt="Post" />
      
      <div className="p-[16px]">
        <div className="flex gap-[8px] items-center text-[14px] text-gray-600">
          Jan 20, 2024 <div className="bg-pink-600 w-[5px] h-[5px] rounded-full"></div> Author Lastname
        </div>

        <div className="mt-4 mb-4">
          <h2 className="text-[20px] font-bold text-navy-900">This is the title of the article with two lines</h2>
          <p className="text-[14px] text-gray-700">
            This is the title of the article with two lines Lorem ipsum dolor
            sit amet consectetur. Donec sed faucibus sit id viverra. Etiam donec
            feugiat tellus etiam. Nulla turpis cras leo lacus pulvinar arcu. Sed
            viverra mattis id vivamus sed lacus sit sagittis sit.
          </p>
        </div>
        <div className="flex gap-[12px] text-xs">
          <div className="rounded-[42px] bg-gray-200 text-gray-600 font-semibold px-[12px] py-[8px]">
            Category 1
          </div>
          <div className="rounded-[42px] bg-gray-200 text-gray-600 font-semibold px-[12px] py-[8px]">
            Category 2
          </div>
        </div>
      </div>
    </div>
  );
}
