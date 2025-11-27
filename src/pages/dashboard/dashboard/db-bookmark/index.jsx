import React from "react";
import DashboardPage from "../../../../components/dashboard/dashboard/db-bookmark";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Bookmarks | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

export default function DBBookmark() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <DashboardPage />
    </>
  );
}
