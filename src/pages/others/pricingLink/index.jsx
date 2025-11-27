import React from 'react'
import Header1 from "@/components/header/header-1";
import MetaComponent from "@/components/common/MetaComponent";
import DefaultFooter from "@/components/footer/default";
import CallToActions from "@/components/common/CallToActions";
import PricingLinkPage from '@/components/pricingLink/PricingLinkPage';

const metadata = {
  title: "Become Expert | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

const PricingLink = () => {
  return (
    <>
        <MetaComponent meta={metadata} />
        {/* End Page Title */}

        <div className="header-margin"></div>
        {/* header top margin */}

        <Header1 staticHeader={true}/>
        {/* header top margin */}

        <section>
          <div className="container">
            <div className="tabs js-tabs">
               <PricingLinkPage/>     
            </div>
          </div>
      </section>
      {/* End terms section */}

      <CallToActions />
      {/* End Call To Actions Section */}

      <DefaultFooter />
      {/* End Call To Actions Section */}

    </>
  )
}

export default PricingLink