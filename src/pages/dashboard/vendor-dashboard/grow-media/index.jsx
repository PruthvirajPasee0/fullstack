import React from "react";
import MarketingGrowMedia from "../../../../components/dashboard/vendor-dashboard/marketing-grow-media";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Vendor Grow Marketing",
  description: "Webeazzy - Grow your business",
};

export default function VendorMarketingGrowMedia() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <MarketingGrowMedia />
    </>
  );
}
