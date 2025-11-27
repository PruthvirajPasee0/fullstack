import React from "react";
import MarketingGrowCampaignSetting from "../../../../components/dashboard/vendor-dashboard/marketing-grow-campaign-setting";

import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Vendor Grow Marketing",
  description: "Webeazzy - Grow your business",
};

export default function VendorMarketingGrowCampaignSetting() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <MarketingGrowCampaignSetting />
    </>
  );
}
