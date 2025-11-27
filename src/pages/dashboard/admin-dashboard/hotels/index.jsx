import React from "react";
import DashboardPage from "../../../../components/dashboard/admin-dashboard/hotels";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Admin Hotels | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

export default function BVAdminHotel() {
  return (
    <><br></br>
      <MetaComponent meta={metadata} />
      <DashboardPage />
    </>
  );
}
