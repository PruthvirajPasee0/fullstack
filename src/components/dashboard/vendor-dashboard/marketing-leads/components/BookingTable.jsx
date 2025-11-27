import { useState } from "react";
import Pagination from "../../common/Pagination";
import ActionsButton from "../components/ActionsButton";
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


const BookingTable = () => {
  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = data.slice(startIndex, endIndex);

  return (
    <>
      <div className="tabs -underline-2 js-tabs">
        <div className="tabs__content pt-0 js-tabs-content">
          <div className="tabs__pane -tab-item-1 is-tab-el-active">
            <div className="overflow-scroll scroll-bar-1">
              <table className="table-3 -border-bottom col-12">
                <thead className="bg-light-2">
                  <tr className="">
                    <th>Ad Banner</th>
                    <th>Title</th>
                    <th>Start Date</th>
                    <th>Total Price</th>
                    <th>Status</th>
                    <th>Action</th>
                    <th>Contact</th>
                    <th>See Details</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((item, index) => (
                    <tr key={index} className="">
                      <td>
                        <img
                          src={item.icon}
                          alt="icon"
                          style={{ minWidth: "3rem", minHeight: "3rem", maxWidth: "6rem", maxHeight: "6rem" }}
                        />
                      </td>
                      <td className="fw-500">{item.title}</td>
                      <td>{item.date}</td>
                      <td className="fw-500">Rs. 2000</td>
                      <td>
                        <span className="rounded-100 py-4 px-10 text-center text-14 fw-500 bg-yellow-4 text-yellow-3">
                          Pending
                        </span>
                      </td>
                      <td><ActionsButton /></td>
                      <td>
                        <Link to={item.buttonUrl} className="btn px-3 py-1">
                          <img src={"/img/dashboard/icons/phone-call.png"} alt="icon" style={{ width: "2.6rem", height: "2.6rem" }} />
                        </Link>
                      </td>
                      <td className="d-flex">
                        <Link to={`/admin-dashboard/lead-details/${encodeURIComponent(item.lead_id)}/${encodeURIComponent(item.title)}`} className="d-flex align-items-center p-3 text-white bg-primary rounded">Details</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
    </>
  );
};

export default BookingTable;
