import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import ArrowLeft from "../components/ui/icons/ArrowLeft";

export default function Post() {
  return (
    <div className="grid grid-cols-12 gap-4 mt-10">
      <div className="col-span-2 mx-auto">
        <Link to="/">
          <button className="flex items-center gap-3 px-4 py-3 text-pink-600 font-bold text-base rounded-[54px] border-[1px] border-b-pink-600 hover:bg-pink-100 transition duration-200">
            <ArrowLeft />
            Back
          </button>
        </Link>
      </div>

      <div className="col-span-8 p-12">
        <h1 className="text-[56px] text-navy-900 font-bold leading-[100%] mb-6">
          This is the title of the article with two lines
        </h1>

        <div className="border-b-[1px] border-b-gray-200">
          <div className="flex items-center gap-4 mb-6">
            <div>
              <img src="/author.jpg" alt="Author" />
            </div>
            <div>
              <h3 className="text-base mb-1.5">
                Written by:{" "}
                <span className="text-base font-semibold">Dentusu</span>
              </h3>
              <h4 className="text-gray-600">Jan 20, 2024</h4>
            </div>
          </div>

          <img
            className="w-full max-h-[383px] rounded-2xl"
            src="/post-image.jpg"
            alt=""
          />

          <div className="text-navy-900 text-base mt-6 mb-12 space-y-6">
            <p>
              Lorem ipsum dolor sit amet consectetur. Sit ultrices tempus ut
              vulputate sit suscipit commodo elementum. Risus et proin turpis
              leo risus etiam porttitor. Velit quam sit vivamus quis lectus
              risus sed arcu velit. Augue auctor nullam non dignissim gravida
              odio. Hac non sed et at suspendisse ut. Ut est nam maecenas
              placerat enim molestie tortor. Ligula morbi fermentum nibh pretium
              netus. Luctus sed vulputate blandit duis. Sed ipsum est malesuada
              aenean tincidunt ornare. In rhoncus mi sapien at a vel adipiscing.
              Pellentesque dapibus nibh tristique turpis adipiscing dolor.
              Lobortis ut sit convallis id tristique ut pellentesque feugiat
              sed. Pellentesque neque ultricies vulputate risus risus eu varius
              amet. Enim facilisi blandit etiam libero neque molestie eleifend
              convallis.
            </p>

            <p>
              Fermentum sit id vitae lectus dignissim. Ultricies hac quisque sit
              vitae auctor ac. Eleifend semper netus eu in gravida. Eget pretium
              quam hac sit enim. A facilisis non vitae eget in. Elementum luctus
              in a quis aenean sed eleifend. Cursus quam egestas nunc pretium
              laoreet eu nunc risus. A velit lorem elementum facilisis odio ac
              cursus turpis. Gravida enim sed vitae gravida.
            </p>

            <p>
              Ut ac purus eget in quisque id quam. At erat egestas sagittis
              viverra ullamcorper tellus tincidunt. Enim nunc amet elementum
              egestas sapien gravida cursus eget. Ultricies lectus quis
              porttitor ultrices nisi et ipsum ipsum. Praesent dolor consequat
              facilisis eu. Sem scelerisque pellentesque in scelerisque in purus
              id non. Nulla cursus nunc sed etiam. Feugiat urna proin vitae eget
              risus. Elementum viverra sed elit mi scelerisque.
            </p>

            <p>
              Egestas at et phasellus maecenas tempus molestie pulvinar dapibus
              tristique. Libero tellus viverra vel quisque erat enim quis
              lacinia. Metus aliquam et est sit tincidunt facilisis sagittis
              velit. Augue tellus varius dolor cras. Eget tincidunt at tincidunt
              risus. Egestas tellus ornare vulputate ipsum at et scelerisque
              tristique. Suscipit nec aliquam euismod molestie cursus odio
              mauris faucibus amet. Sed nec neque dignissim suspendisse enim
              integer. Aliquet vitae enim arcu eu duis posuere.
            </p>

            <p>
              At sit mattis enim semper vestibulum facilisis hendrerit. Eget
              diam nunc aliquam viverra amet turpis nibh lacinia. Adipiscing
              molestie a ac magna. Viverra neque fringilla in libero scelerisque
              duis lacus pulvinar. Eu tempus vel leo eget massa venenatis. Sit
              orci proin suspendisse scelerisque tincidunt ut aliquam sodales
              enim.
            </p>
          </div>
        </div>

        <div className="">
          <h2 className="text-navy-900 text-[36px] font-semibold mt-12 mb-6">
            Latest articles
          </h2>

          <div className="grid grid-cols-12 gap-6">
            {[...new Array(3).keys()].map((id: number) => (
              <div className="col-span-4" key={id}>
                <Card
                  key={id}
                  id={id}
                  date={"Jan 20, 2024"}
                  lastname={"Author Lastname"}
                  title={"This is the title of the article with two lines"}
                  description={
                    "Lorem ipsum dolor sit amet consectetur. Donec sed faucibus sit id viverra. Etiam donec feugiat tellus etiam. Nulla turpis cras leo lacus pulvinar arcu. Sed viverra mattis id vivamus sed lacus sit sagittis sit."
                  }
                  categories={["Category 1", "Category 2"]}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-2"></div>
    </div>
  );
}
