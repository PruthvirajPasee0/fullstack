import React from "react";
import MarketingLeads from "../../../../components/dashboard/vendor-dashboard/marketing-leads";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Vendor Grow Marketing",
  description: "Webeazzy - Grow your business",
};

export default function VendorMarketingLeads() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <MarketingLeads />
    </>
  );
}
