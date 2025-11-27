import React from "react";
import DashboardPage from "../../../../components/dashboard/dashboard/db-send-email";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Settings | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

export default function DBSendEmail() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <DashboardPage />
    </>
  );
}
