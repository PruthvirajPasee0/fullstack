import GuestSearch from "./GuestSearch";
import DateSearch from "./DateSearch";
import { showAlert } from "@/utils/isTextMatched";
import { useEffect, useState } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import { getId, getUserId, isLoggedInUser } from "@/utils/DOMUtils";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { api } from "@/utils/apiProvider";

const index = ({
  type = "venue",
  id,
  venue,
  fullName,
  setFullName,
  phone,
  setPhone,
  email,
  setEmail,
  guests,
  setGuests,
  rooms,
  setRooms,
  functionTypes,
  setFunctionTypes,
  notifyWhatsapp,
  setNotifyWhatsapp,
}) => {
  const navigate = useNavigate();
  const today = new DateObject();
  const [bookingDates, setBookingDates] = useState([
    today,
    new DateObject().add(1, "days"),
  ]);
  const [appointmentDate, setAppointmentDate] = useState(today);

  function generatePassword(length = 8) {
    const chars =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+[]{}";
    let password = "";
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  const state = useLocation()?.state || null;

  const userEmail = localStorage.getItem("email");

  async function sendEmailToThreeParties(email) {
    const apiBody = {
      user_email: email,
      venue_email: venue.venueData.venue_email,
      venue_name: venue.venueData.venue_name,
      venue_phone_no: venue.venueData.venue_phone_no,
      venue_rate: venue.venueData.venue_rate,
      venue_address: venue.venueData.venue_address,
      venue_region_name: venue.venueData.region_name,
      venue_state: venue.venueData.state,
      venue_pincode: venue.venueData.pincode,
    };
    try {
      const response = await axios.post(
        `${api}/api/booking/send-email-to-three`,
        apiBody
      );
      if (response.status === 201) {
        console.log("Email to three :", response);
        showAlert("Enquiry Sent", "success");
      } else {
        showAlert(response.data.error, "danger");
      }
    } catch (error) {
      showAlert("Something went wrong");
      console.error("Errorr:", error);
    }
  }

  const handleOnClick = async (e) => {
    e.preventDefault();

    if (isLoggedInUser()) {
      const object =
        type === "venue"
          ? { venue_id: venue.venueData.venue_id }
          : { vendor_id: venue.venueData.vendor_id };
      const apiBody = {
        user_id: getUserId(),
        type: type,
        status: "Pending",
        booking_dates: bookingDates.toString(),
        appointment_date: appointmentDate.toString(),
        full_name: fullName,
        phone: phone,
        email: email,
        guests: guests,
        rooms: rooms,
        function_types: functionTypes,
        notify_whatsapp: notifyWhatsapp ? 1 : 0,
        ...object,
      };

      try {
        const response = await axios.post(
          `${api}/api/booking/create-booking`,
          apiBody
        );
        if (response.status === 201) {
          showAlert("Enquiry Sent", "success");
          await sendEmailToThreeParties(userEmail);
        } else {
          showAlert(response.data.error, "danger");
        }
      } catch (error) {
        showAlert("Something went wrong");
        console.error("Error:", error);
      }
    } else if (!isLoggedInUser()) {
      const generatedPassword = generatePassword();
      const formLocal = {
        name: fullName,
        email: email,
        mobile: phone,
        role: "user",
        password: generatedPassword,
        confirmPassword: generatedPassword,
      };

      try {
        const response = await axios.post(
          `${api}/api/user/create-users`,
          formLocal
        );
        if (response.data.result !== 0) {
          showAlert("Account details sent on Email!");
        } else {
          showAlert("Something went wrong", "danger");
          return;
        }
      } catch (error) {
        showAlert(error.response.data.error, "danger");
        console.error("Error:", error);
        return;
      }

      // Account creation above and venue booking below

      const localRole = "user";

      const loginForm = {
        email: email,
        password: generatedPassword,
      };

      try {
        const response = await axios.post(`${api}/api/auth/login`, {
          ...loginForm,
          role: localRole,
        });
        if (response.status === 200) {
          localStorage.setItem(
            `${localRole}Id`,
            response.data.userDate.user_id
          );
          localStorage.setItem("role", response.data.userDate.role);
          localStorage.setItem("email", response.data.userDate.email);

          // if (state !== null && state.type !== null && state.id !== null) {
          //   navigate(`/${state.type}/${state.id}`);
        } else {
          showAlert("Something went wrong.", "danger");
        }
      } catch (error) {
        showAlert(error?.response?.data?.error, "danger");
        console.error("Error:", error);
      }

      // Account creation above and venue booking below

      const object =
        type === "venue"
          ? { venue_id: venue.venueData.venue_id }
          : { vendor_id: venue.venueData.vendor_id };
      const apiBody = {
        user_id: getUserId(),
        type: type,
        status: "Pending",
        booking_dates: bookingDates.toString(),
        appointment_date: appointmentDate.toString(),
        full_name: fullName,
        phone: phone,
        email: email,
        guests: guests,
        rooms: rooms,
        function_types: functionTypes,
        notify_whatsapp: notifyWhatsapp ? 1 : 0,
        ...object,
      };

      try {
        const response = await axios.post(
          `${api}/api/booking/create-booking`,
          apiBody
        );
        if (response.status === 201) {
          navigate(`/dashboard/db-dashboard`);
          showAlert("Enquiry Sent", "success");
          await sendEmailToThreeParties(email);
        } else {
          showAlert(response.data.error, "danger");
        }
      } catch (error) {
        showAlert("Something went wrong");
        console.error("Error:", error);
      }
    } else {
      navigate("/signup", {
        state: { type: type, id: id },
      });
    }
  };

  return (
    <>
      <div className="col-12">
        <div className="searchMenu-date px-20 py-10 border-bottom rounded-4 -right js-form-dd js-calendar">
          <div>
            <h4 className=" text-14 fw-500 ls-2 lh-16">From Date - To Date</h4>
            <div className=" text-14 text-light-1 ls-2 lh-16 custom_dual_datepicker">
              <DatePicker
                inputClass="custom_input-picker"
                containerClassName="custom_container-picker"
                value={bookingDates}
                onChange={setBookingDates}
                numberOfMonths={2}
                offsetY={10}
                range
                rangeHover
                format="DD MMMM YYYY"
                minimumDate={today} // Start date is today
                maximumDate={today.add(5, "days")} // Limit selection to 5 days from today
              />
            </div>
          </div>
        </div>
      </div>

      <div className="col-12">
        {type === "venue" && (
          <div className="searchMenu-date px-20 py-10 border-bottom rounded-4 -right js-form-dd js-calendar">
            <div>
              <h4 className=" text-14 fw-500 ls-2 lh-16">Schedule Visit</h4>
              <div className=" text-14 text-light-1 ls-2 lh-16 custom_dual_datepicker">
                <DatePicker
                  inputClass="custom_input-picker"
                  containerClassName="custom_container-picker"
                  value={appointmentDate}
                  onChange={setAppointmentDate}
                  numberOfMonths={1}
                  offsetY={10}
                  rangeHover
                  format="DD MMMM YYYY HH:mm"
                  minimumDate={today} // Start date is today
                  maximumDate={today.add(5, "days")} // Limit to 5 days from today
                  plugins={[
                    <TimePicker position="bottom" hideSeconds mStep={30} />,
                  ]}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="col-12">
        <div className="button-item h-full">
          <button
            className="button -dark-1 px-35 h-60 col-12 bg-blue-1 text-white"
            onClick={handleOnClick}
          >
            Send Enquiry
          </button>
        </div>
      </div>
    </>
  );
};

export default index;
