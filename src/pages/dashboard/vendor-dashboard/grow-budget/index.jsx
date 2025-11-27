import React from "react";
import MarketingGrowBudget from "../../../../components/dashboard/vendor-dashboard/marketing-grow-budget";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Vendor Grow Marketing",
  description: "Webeazzy - Grow your business",
};

export default function VendorMarketingGrowBudget() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <MarketingGrowBudget />
    </>
  );
}
