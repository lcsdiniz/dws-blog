import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import ArrowLeft from "../components/ui/icons/ArrowLeft";

export default function Post() {
  return (
    <div className="post">
      <div className="post__back">
        <Link to="/">
          <button className="post__back-btn">
            <ArrowLeft />
            Back
          </button>
        </Link>
      </div>

      <div className="post__content">
        <h1 className="post__title">
          This is the title of the article with two lines
        </h1>

        <div className="post__article">
          <div className="post__author">
            <div className="post__author-img">
              <img src="/author.jpg" alt="Author" />
            </div>
            <div className="post__author-info">
              <h3>
                Written by: <span className="post__author-name">Dentusu</span>
              </h3>
              <h4 className="post__date">Jan 20, 2024</h4>
            </div>
          </div>

          <img
            className="post__image"
            src="/post-image.jpg"
            alt=""
          />

          <div className="post__text">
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

        <div className="post__latest">
          <h2 className="post__latest-title">Latest articles</h2>

          <div className="post__latest-grid">
            {[...new Array(3).keys()].map((id: number) => (
              <div className="post__latest-item" key={id}>
                <Card
                  id={id}
                  date={"Jan 20, 2024"}
                  lastname={"Author Lastname"}
                  title={"This is the title of the article with two lines"}
                  description={
                    "Lorem ipsum dolor sit amet consectetur. Donec sed faucibus sit id viverra. Etiam donec feugiat tellus etiam..."
                  }
                  categories={["Category 1", "Category 2"]}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="post__sidebar"></div>
    </div>
  );
}
