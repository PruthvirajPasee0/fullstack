import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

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

const optionData = ["Interested","Not connected","In Progress","Not Answered","Converted", "Visited","Dead"];

const DashboardCard = () => {
  let params = useParams();
  const id = params.lead_id;
  console.log('id : ',id)
  const lead = data.find((item) => item.lead_id == id) || data[0];
  
  console.log('lead : ',lead);

  return (
    <>
      <div className="row">
          <div className="col-12">
            <div className="p-3 rounded-4 bg-white shadow-sm">
              <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
                
                <div className="flex-grow-1 mb-2 mb-md-0 ml-10">
                  <div className="fw-bolder mb-0 text-26 ml-10">{lead.title}</div>
                  <div className="text-primary fw-bold text-18 mt-0 mb-0  ml-10">
                    {lead.description}
                  </div>
                  <div className="d-flex align-items-center flex-wrap">
                    <span className="text-primary text-14 fw-bold me-0  ml-10">
                      Added: {lead.date}
                      </span>
                  </div>
                  <div>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/phone-call.png"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/mail_2772388.png"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/whatsapp.svg"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                </div>
                </div>
                
                <div className="me-md-3 mb-2 mb-md-0 d-flex align-items-center">
                  <img
                    src={lead.icon}
                    alt="icon"
                    style={{ width: "12rem", height: "12rem" }}
                  />
                </div>
              </div>
              <hr/>
              <div className="d-flex flex-column flex-md-row align-items-center align-items-md-center justify-content-between">
                <div className="flex-grow-1 mb-2 mb-md-0 ml-10">
                  <div className="fw-bold mb-0 text-20 ml-10">Status</div>
                  <div className="ml-10 d-flex justify-content-between" style={{flexWrap:"wrap",alignItems:"center"}}>
                    {optionData.map((item,index) => (
                      <div key={index} className="d-flex flex-column align-items-center text-grey text-16 p-2 rounded border">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* <hr/> */}
              {/* <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
                
                <div className="flex-grow-1 mb-2 mb-md-0 ml-10">
                  <div className="fw-bold mb-0 text-26 ml-10">{lead.title}</div>
                  <div className="text-primary text-18 font-bold mt-0 mb-0  ml-10">
                    {lead.description}
                  </div>
                  <div className="d-flex align-items-center flex-wrap">
                    <span className="text-primary text-14 font-bold me-0  ml-10">
                      Added: {lead.date}
                      </span>
                  </div>
                  <div>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/phone-call.png"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/mail_2772388.png"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/whatsapp.svg"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                </div>
                </div>
                
                
              </div> */}
              {/* <hr/> */}
              {/* <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
                
                <div className="flex-grow-1 mb-2 mb-md-0 ml-10">
                  <div className="fw-bold mb-0 text-26 ml-10">{lead.title}</div>
                  <div className="text-primary text-18 font-bold mt-0 mb-0  ml-10">
                    {lead.description}
                  </div>
                  <div className="d-flex align-items-center flex-wrap">
                    <span className="text-primary text-14 font-bold me-0  ml-10">
                      Added: {lead.date}
                      </span>
                  </div>
                  <div>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/phone-call.png"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/mail_2772388.png"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/whatsapp.svg"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                </div>
                </div>
                
                
              </div> */}
              {/* <hr/> */}
              {/* <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
                
                <div className="flex-grow-1 mb-2 mb-md-0 ml-10">
                  <div className="fw-bold mb-0 text-26 ml-10">{lead.title}</div>
                  <div className="text-primary text-18 font-bold mt-0 mb-0  ml-10">
                    {lead.description}
                  </div>
                  <div className="d-flex align-items-center flex-wrap">
                    <span className="text-primary text-14 font-bold me-0  ml-10">
                      Added: {lead.date}
                      </span>
                  </div>
                  <div>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/phone-call.png"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/mail_2772388.png"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                  <Link to={lead.buttonUrl} className="btn">
                    <img
                      src={"/img/dashboard/icons/whatsapp.svg"}
                      alt="icon"
                      style={{ width: "2rem", height: "2rem" }}
                    />
                  </Link>
                </div>
                </div>
                
                
              </div> */}
            </div>
          </div>
      </div>
    </>
  );
};

export default DashboardCard;
