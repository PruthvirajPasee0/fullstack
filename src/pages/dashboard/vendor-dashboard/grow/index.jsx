import React from "react";
import MarketingGrow from "../../../../components/dashboard/vendor-dashboard/marketing-grow";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Vendor Grow Marketing",
  description: "Webeazzy - Grow your business",
};

export default function VendorMarketingGrow() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <MarketingGrow />
    </>
  );
}
