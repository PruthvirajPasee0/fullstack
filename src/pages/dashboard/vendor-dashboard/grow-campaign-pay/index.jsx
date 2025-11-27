import React from "react";
import MarketingGrowCampaignPay from "../../../../components/dashboard/vendor-dashboard/marketing-grow-campaign-pay";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Vendor Grow Marketing",
  description: "Webeazzy - Grow your business",
};

export default function VendorMarketingGrowCampaignPay() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <MarketingGrowCampaignPay />
    </>
  );
}
