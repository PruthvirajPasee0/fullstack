import React from "react";
import MarketingLeadDetails from "../../../../components/dashboard/vendor-dashboard/marketing-lead-details";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Vendor Grow Marketing",
  description: "Webeazzy - Grow your business",
};

export default function VendorMarketingLeadDetails() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <MarketingLeadDetails />
    </>
  );
}
