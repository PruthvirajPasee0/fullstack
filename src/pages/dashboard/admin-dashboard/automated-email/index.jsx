import React from 'react'
import DashboardPage from "../../../../components/dashboard/admin-dashboard/automated-email/index";
import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Automated Email | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

const index = () => {
  return (
    <>
      <MetaComponent meta={metadata} />
      <DashboardPage />
    </>
  )
}

export default index;

