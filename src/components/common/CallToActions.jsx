// import { api } from "@/utils/apiProvider";
// import { getUserId } from "@/utils/DOMUtils";
// import { showAlert } from "@/utils/isTextMatched";
// import axios from "axios";
// import { useEffect, useState } from "react";

// const CallToActions = ({ data, business, disabled, claim = false }) => {
//   const [email, setEmail] = useState(localStorage.getItem(""));

//   useEffect(() => {
//     const localEmail = localStorage.getItem("email");
//     console.log("outside :", localEmail);
//     if (localEmail) {
//       setEmail(localEmail);
//       console.log("inside :", localEmail);
//     }
//   }, []);

//   const claimBusiness = async () => {
//     showAlert("Claim under process!", "success");
//     try {
//       if (email === "") {
//         showAlert("Email can't be empty!", "warning");
//         return;
//       }
//       const response = await axios.post(`${api}/api/claim/postClaim`, {
//         email: email,
//         id: business === "venue" ? data.venue_id : data.service_reg_id,
//         type: business,
//       });
//       if (response.data.success) {
//         showAlert(response.data.message, "success");
//       }
//     } catch (error) {
//       showAlert(error?.response?.data?.message, "danger");
//     }
//   };

//   return (
//     <section
//       id="claimBussiness"
//       className="layout-pt-md layout-pb-md bg-dark-2"
//     >
//       <div className="container">
//         <div className="row y-gap-30 justify-between items-center">
//           <div className="col-auto">
//             <div className="row y-gap-20  flex-wrap items-center">
//               <div className="col-auto">
//                 <div className="icon-newsletter text-60 sm:text-40 text-white" />
//               </div>
//               {claim ? (
//                 <div className="col-auto">
//                   <h4 className="text-26 text-white fw-600">
//                     This business is associated with{" "}
//                     {data?.name || data?.vendor_name || ""}
//                   </h4>
//                   {disabled && (
//                     <div className="text-white">Claim your business</div>
//                   )}
//                 </div>
//               ) : (
//                 <div className="col-auto">
//                   <h4 className="text-26 text-white fw-600">Join our letter</h4>
//                   <div className="text-white">
//                     This business is ready to be associated with you.
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//           {/* End .col */}

//           {claim ? (
//             <div className="col-auto">
//               <div className="single-field -w-410 d-flex x-gap-10 y-gap-20">
//                 <div>
//                   <input
//                     className="bg-white h-60"
//                     type="text"
//                     value={email}
//                     onChange={(e) => {
//                       setEmail(e.target.value);
//                     }}
//                     placeholder="Your registered Email"
//                   />
//                 </div>
//                 {/* End email input */}

//                 <div>
//                   <button
//                     className="button -md h-60 bg-blue-1 text-white"
//                     onClick={claimBusiness}
//                   >
//                     Claim Your Business
//                   </button>
//                 </div>
//                 {/* End subscribe btn */}
//               </div>
//             </div>
//           ) : (
//             <div className="col-auto">
//               <div className="single-field -w-410 x-gap-10 y-gap-20">
//                 <div>
//                   <input
//                     className="bg-white h-60"
//                     type="text"
//                     placeholder="Enter Your Email"
//                   />
//                 </div>
//                 {/* End email input */}

//                 <div>
//                   <button className="button -md h-60 bg-blue-1 text-white">
//                     Submit
//                   </button>
//                 </div>
//                 {/* End subscribe btn */}
//               </div>
//             </div>
//           )}
//           {/* End .col */}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CallToActions;

import { api } from "@/utils/apiProvider";
import { getIDFromURL } from "@/utils/DOMUtils";
import { showAlert } from "@/utils/isTextMatched";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const CallToActions = ({
  data,
  business = "venue",
  disabled,
  claim = false,
}) => {
  let params = useParams();

  if (params && params.id) {
    var v_id = getIDFromURL(params.id);
  }
  const [email, setEmail] = useState("");
  // const [id, setId] = useState(0);

  useEffect(() => {
    const localEmail = localStorage.getItem("email");
    if (localEmail) {
      setEmail(localEmail);
    }
  }, []);

  // useEffect(() => {
  //   if (data) {
  //     setId(data.venue_id);
  //     console.log("Updated id:", data.venue_id);
  //   }
  // }, []);

  // Simple email format check
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  var thisData = data;
  const claimBusiness = async () => {
    if (!email) {
      showAlert("Email can't be empty!", "warning");
      return;
    }
    if (!isValidEmail(email)) {
      showAlert("Please enter a valid email address!", "warning");
      return;
    }

    // const businessId =
    //   business === "venue" ? data?.venue_id : data?.service_reg_id;

    // if (!businessId) {
    //   showAlert("Business ID is missing", "danger");
    //   return;
    // }

    try {
      const apiBody = {
        email,
        id: v_id,
        type: "venue",
      };
      const response = await axios.post(`${api}/api/claim/postClaim`, apiBody);
      if (response.data.success) {
        showAlert(response.data.message, "success");
      } else {
        showAlert(response.data.message || "Claim failed", "danger");
      }
    } catch (error) {
      showAlert(
        error?.response?.data?.message || "Something went wrong",
        "danger"
      );
    }
  };

  return (
    <section
      id="claimBussiness"
      className="layout-pt-md layout-pb-md bg-dark-2"
    >
      <div className="container">
        <div className="row y-gap-30 justify-between items-center">
          <div className="col-auto">
            <div className="row y-gap-20 flex-wrap items-center">
              <div className="col-auto">
                <div className="icon-newsletter text-60 sm:text-40 text-white" />
              </div>
              {/* {claim ? (
                <div className="col-auto">
                  <h4 className="text-26 text-white fw-600">
                    This business is associated with{" "}
                    {data?.name || data?.vendor_name || ""}
                  </h4>
                  {!disabled && (
                    <div className="text-white">
                      You can claim this business
                    </div>
                  )}
                  {disabled && (
                    <div className="text-white opacity-50">
                      This business is already claimed or unavailable
                    </div>
                  )}
                </div>
              ) : ( */}
              <div className="col-auto">
                <h4 className="text-26 text-white fw-600">
                  Claim this Business
                </h4>
                <div className="text-white">
                  This business is ready to be associated with you.
                </div>
              </div>
              {/* )} */}
            </div>
          </div>

          <div className="col-auto">
            <div className="single-field -w-410 d-flex x-gap-10 y-gap-20">
              <input
                className="bg-white h-60 flex-grow"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your registered Email"
              />
            </div>
            <div>
              <button
                className="mt-30 button p-2 h-60 bg-blue-1 text-white"
                onClick={claimBusiness}
              >
                Claim Your Business
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActions;
