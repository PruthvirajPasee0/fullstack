const Faq = () => {
const faqContent = [
  {
    id: 1,
    collapseTarget: "One",
    title: "What is Pets24x7?",
    content: `Pets24x7 is your trusted platform for finding top-quality pet care services. From grooming and boarding to training and veterinary care, we connect pet parents with verified and reliable providers.`,
  },
  {
    id: 2,
    collapseTarget: "Two",
    title: "How do I book a pet service through Pets24x7?",
    content: `It’s easy! Browse our curated list of pet care centers, check service availability, and book directly through our platform. We make the entire process smooth and convenient.`,
  },
  {
    id: 3,
    collapseTarget: "Three",
    title: "Are all service providers on Pets24x7 verified?",
    content: `Yes, we thoroughly vet and verify all listed pet service providers to ensure your pets receive only the best care.`,
  },
  {
    id: 4,
    collapseTarget: "Four",
    title: "Can I choose services based on my pet’s needs?",
    content: `Absolutely! You can select services based on pet type, breed, and specific needs. From grooming styles to dietary preferences, everything is customizable.`,
  },
  {
    id: 5,
    collapseTarget: "Five",
    title: "How can I list my pet care service on Pets24x7?",
    content: `If you offer pet care services, click on “List Your Business” and complete the registration. Our team will review your application and get back to you promptly.`,
  },
];

  return (
    <>
      {faqContent.map((item) => (
        <div className="col-12" key={item.id}>
          <div className="accordion__item px-20 py-20 border-light rounded-4">
            <div
              className="accordion__button d-flex items-center"
              data-bs-toggle="collapse"
              data-bs-target={`#${item.collapseTarget}`}
            >
              <div className="accordion__icon size-40 flex-center bg-light-2 rounded-full mr-20">
                <i className="icon-plus" />
                <i className="icon-minus" />
              </div>
              <div className="button text-dark-1 text-start">{item.title}</div>
            </div>
            {/* End accordion button */}

            <div
              className="accordion-collapse collapse"
              id={item.collapseTarget}
              data-bs-parent="#Faq1"
            >
              <div className="pt-15 pl-60">
                <p className="text-15">{item.content}</p>
              </div>
            </div>
            {/* End accordion conent */}
          </div>
        </div>
      ))}
    </>
  );
};

export default Faq;
