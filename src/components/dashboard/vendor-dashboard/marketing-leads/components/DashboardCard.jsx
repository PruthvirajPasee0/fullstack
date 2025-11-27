import { useState } from "react";
import { Link } from "react-router-dom";

const data = [
  {
    lead_id:1,
    title: "Demo Lead1",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/google_ads",
  },
  {
    lead_id:2,
    title: "Demo Lead2",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/facebook_ads",
  },
  {
    lead_id:3,
    title: "Demo Lead3",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/google_ads",
  },
  {
    lead_id:4,
    title: "Demo Lead4",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/facebook_ads",
  },
  {
    lead_id:5,
    title: "Demo Lead5",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/google_ads",
  },
  {
    lead_id:6,
    title: "Demo Lead6",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/facebook_ads",
  },
  {
    lead_id:7,
    title: "Demo Lead7",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/google_ads",
  },
  {
    lead_id:8,
    title: "Demo Lead8",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/facebook_ads",
  },
  {
    lead_id:9,
    title: "Demo Lead9",
    description: "+9199978734672",
    icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
    date: "20-07-2018",
    buttonUrl: "/vendor-dashboard/google_ads",
  },
];

const DashboardCard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const paginatedData = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <>
      <div className="row gy-3">
        {paginatedData.map((item, index) => (
          <div key={index} className="col-12">
            <div className="p-3 rounded-4 bg-white shadow-sm">
              <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
                
                <div className="me-md-3 mb-2 mb-md-0 d-flex align-items-center">
                  <img
                    src={item.icon}
                    alt="icon"
                    style={{ wlead_idth: "6rem", height: "6rem" }}
                  />
                </div>
                
                <div className="flex-grow-1 mb-2 mb-md-0">
                  <div className="fw-bold mb-0">{item.title}</div>
                  <div className="text-muted small mt-0 mb-0">
                    {item.description}
                  </div>
                  <div className="d-flex align-items-center flex-wrap">
                    <span className="text-muted small me-0">
                      Added: {item.date}
                    </span>
                  </div>
                </div>
                <div className="d-flex">
                

                  <Link to={item.buttonUrl} className="btn px-3 py-1">
                    <img
                      src={"/img/dashboard/icons/phone-call.png"}
                      alt="icon"
                      style={{ wlead_idth: "2.6rem", height: "2.6rem" }}
                    />
                  </Link>
                  
                <Link to={`/vendor-dashboard/lead-details/${encodeURIComponent(item.lead_id)}/${encodeURIComponent(item.title)}`} className="d-flex align-items-center p-1 text-white bg-warning rounded">See Details</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="d-flex justify-content-center mt-20">
        <button
          className="btn btn-outline-primary me-2"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, lead_idx) => (
          <button
            key={lead_idx}
            className={`btn me-1 ${
              currentPage === lead_idx + 1
                ? "btn-primary"
                : "btn-outline-secondary"
            }`}
            onClick={() => handlePageChange(lead_idx + 1)}
          >
            {lead_idx + 1}
          </button>
        ))}

        <button
          className="btn btn-outline-primary ms-2"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default DashboardCard;


// import { Link } from "react-router-dom";

// const data = [
//   {
//     title: "Demo Lead1",
//     description: "+9199978734672",
//     icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
//     date: "20-07-2018",
//     buttonUrl: "/vendor-dashboard/google_ads",
//   },
//   {
//     title: "Demo Lead2",
//     description: "+9199978734672",
//     icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
//     date: "20-07-2018",
//     buttonUrl: "/vendor-dashboard/facebook_ads",
//   },
//   {
//     title: "Demo Lead3",
//     description: "+9199978734672",
//     icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
//     date: "20-07-2018",
//     buttonUrl: "/vendor-dashboard/google_ads",
//   },
//   {
//     title: "Demo Lead4",
//     description: "+9199978734672",
//     icon: "/img/dashboard/icons/21ccee04-d7be-486c-b6b2-5e41eb0edf9c.jpg",
//     date: "20-07-2018",
//     buttonUrl: "/vendor-dashboard/facebook_ads",
//   },
// ];

// const DashboardCard = () => {
//   return (
//     <div className="row gy-3">
//       {data.map((item, index) => (
//         <div key={index} className="col-12">
//           <div className="p-3 rounded-4 bg-white shadow-sm">
//             <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
//               {/* Icon */}
//               <div className="me-md-3 mb-2 mb-md-0 d-flex align-items-center">
//                 <img
//                   src={item.icon}
//                   alt="icon"
//                   style={{ wlead_idth: "6rem", height: "6rem" }}
//                   // className="d-none d-md-block"
//                 />
//               </div>

//               {/* Text Content */}
//               <div className="flex-grow-1 mb-2 mb-md-0">
//                 <div className="fw-bold mb-0">{item.title}</div>
//                 <div className="text-muted small mt-0 mb-0">{item.description}</div>
//                 <div className="d-flex align-items-center flex-wrap">
//                   <span className="text-muted small me-0">Added: {item.date}</span>
//                 </div>
//               </div>

//               {/* Button */}
//               <div>
//                 <Link to={item.buttonUrl} className="btn px-3 py-1">
//                   {/* Get started */}
//                   <img
//                   src={"/img/dashboard/icons/phone-call.png"}
//                   alt="icon"
//                   style={{ wlead_idth: "2.6rem", height: "2.6rem" }}
//                   // className="d-none d-md-block"
//                 />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default DashboardCard;
