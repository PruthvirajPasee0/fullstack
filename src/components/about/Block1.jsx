const Block1 = () => {
  return (
    <>
      <div className="col-lg-5">
        <h2 className="text-30 fw-600">About Pets24x7</h2>
        <p className="mt-5">
          Welcome to <b>Pets24x7</b>, Your Trusted Pet Care Partner!
        </p>
        <p className="text-dark-1 mt-30 lg:mt-40 md:mt-20">
          Pets24x7 is India’s go-to pet care directory, making it easier for pet parents to find reliable services like grooming, boarding, veterinary clinics, trainers, and more—all under one digital platform. Whether you're a dog lover, cat parent, or exotic pet enthusiast, we've got you covered with trusted listings and expert care solutions.
          <br />
          <br />
        </p>
        <h2 className="text-30 fw-600">Our Mission:</h2>
        <p className="text-dark-1 mt-5 lg:mt-40 md:mt-20">
          To simplify and improve pet care experiences for every pet owner in India. Headquartered in Mumbai, Pets24x7 is expanding rapidly to bring quality pet care services to every corner of the country. Join thousands of happy pet parents who rely on Pets24x7 for everything their furry friends need!
        </p>
      </div>
      {/* End .col */}

      <div className="col-lg-6">
        <img
          src="/img/pages/about/2.jpg" // replace with your actual image path
          alt="Pets24x7 About"
          className="rounded-4 w-100"
        />
      </div>
      {/* End .col */}
    </>
  );
};

export default Block1;
