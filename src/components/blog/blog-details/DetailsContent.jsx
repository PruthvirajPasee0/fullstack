import Social2 from "../../common/social/Social2";
import blogsData from "../../../data/blogs";
import { Link } from "react-router-dom";

const DetailsContent = () => {
  return (
    <>
      <h3 className="text-20 fw-500">How to Choose the Right Service for Your Pet</h3>
      <div className="text-15 mt-20">
        Pet parents know that our furry friends deserve the best. Whether it's grooming, training, or healthcare, choosing the right service makes a big difference in their quality of life. Pets24x7 helps you make informed choices by connecting you with trusted professionals.
      </div>

      <ul className="list-disc text-15 mt-30">
        <li>Read reviews and ratings before booking a service provider.</li>
        <li>Check if the service suits your pet’s breed, age, and temperament.</li>
        <li>Ensure the environment is clean and pet-friendly.</li>
        <li>Discuss emergency protocols and insurance coverage upfront.</li>
      </ul>

      <div className="quote mt-30 mb-30">
        <div className="quote__line bg-blue-1" />
        <div className="quote__icon">
          <img src="/img/misc/quote-light.svg" alt="icon" />
        </div>
        <div className="text-18 fw-500">
          “Choosing the right service for your pet is an act of love. Trust your instincts—and the reviews.”
        </div>
      </div>

      <div className="text-15 mt-20">
        At Pets24x7, we believe pet care should be simple and transparent. Our platform allows you to explore verified listings, compare prices, and chat with service providers directly. From grooming salons to emergency vets, everything you need is just a click away.
        <br />
        <br />
        Whether you're a first-time pet owner or a seasoned paw-rent, having a go-to platform saves time, reduces stress, and ensures your pet gets consistent, quality care.
      </div>

      <div className="row y-gap-30 pt-30">
        <div className="col-md-6">
          <img src="/img/blog/single/2.png" alt="image" className="rounded-4" />
          <div className="text-15 mt-10">
            Professional grooming keeps pets clean, healthy, and happy.
          </div>
        </div>
        <div className="col-md-6">
          <img src="/img/blog/single/3.png" alt="image" className="rounded-4" />
          <div className="text-15 mt-10">
            Pet boarding facilities should offer both comfort and safety.
          </div>
        </div>
      </div>

      <div className="text-15 mt-20">
        As pet services grow in demand, it's essential to stay informed. Pets24x7 empowers you with curated blogs, user reviews, and expert advice. Don’t just trust flashy marketing—trust the community of pet lovers sharing real experiences.
        <br />
        <br />
        Sign up today to explore top-rated services in your area. From emergency vets to dog walkers, we’ve got your pets covered—24x7.
      </div>

      <div className="row y-gap-20 justify-between pt-30">
        <div className="col-auto">
          <div className="d-flex items-center">
            <div className="fw-500 mr-10">Share</div>
            <div className="d-flex items-center">
              <Social2 />
            </div>
          </div>
        </div>
        {/* End social share */}

        <div className="col-auto">
          <div className="row x-gap-10 y-gap-10">
            {blogsData.slice(0, 3).map((item) => (
              <div key={item.id} className="col-auto">
                <Link
                  to={`/blog-details/${item.id}`}
                  className="button -blue-1 py-5 px-20 bg-blue-1-05 rounded-100 text-15 fw-500 text-blue-1 text-capitalize"
                >
                  {item.tag}
                </Link>
              </div>
            ))}
          </div>
        </div>
        {/* End tags */}
      </div>
    </>
  );
};

export default DetailsContent;
