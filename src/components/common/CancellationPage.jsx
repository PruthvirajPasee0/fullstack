import { Tab, Tabs, TabList, TabPanel } from "react-tabs";

export const CancellationPage = () => {
  return (
    <Tabs>
      <div className="row y-gap-30">
        <div className="col-lg-3">
          <div className="px-30 py-30 rounded-4 border-light">
            <TabList className="tabs__controls row y-gap-10 js-tabs-controls">
              <Tab className="col-12 tabs__button js-tabs-button">
                Cancellation & Refund Policy
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Terms and Conditions
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Privacy policy
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Shipping Policy
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Pricing Policy
              </Tab>
            </TabList>
          </div>
        </div>
        {/* End .col-lg-3 */}

        <div className="col-lg-9">

                      <TabPanel>
  <div className="tabs__content js-tabs-content" data-aos="fade">
    <h1 className="text-30 fw-600 mb-15">Cancellation & Refund Policy – Pets24x7</h1>
    <h2 className="text-16 fw-500">Effective Date: July 24, 2025</h2>

    <p className="text-15 text-dark-1 mt-5">
      At <strong>Pets24x7</strong>, we aim to deliver a seamless experience to both pet service providers and pet parents. 
      This Cancellation & Refund Policy explains our stance on subscription fees, pay-per-lead payments, and other platform-related charges.
    </p>

    <h2 className="text-16 fw-800 mt-30">1. For Service Providers</h2>
    <p className="text-15 text-dark-1">
      <strong>Subscription Plans (Standard / Premium)</strong><br />
      - Service providers may cancel their subscription at any time.<br />
      - If cancellation is made within 7 days of purchase and no services or leads have been utilized, a full refund may be granted.<br />
      - No refunds will be processed after 7 days or once platform features (like lead access or profile boosts) are used.
      <br /><br />
      <strong>Pay-Per-Lead Purchases</strong><br />
      - Payments for individual leads are non-refundable once contact information has been shared.<br />
      - In the case of invalid leads (e.g., wrong contact details or fake inquiry), providers may report the issue within 48 hours for review and potential credit or replacement.
    </p>

    <h2 className="text-16 fw-800 mt-30">2. Service Termination by Pets24x7</h2>
    <p className="text-15 text-dark-1">
      Pets24x7 reserves the right to suspend or terminate any provider account for violating platform policies.<br />
      - No refunds will be granted for any unused subscription period in such cases.<br />
      - Activities such as misleading listings, spam, or false claims may result in permanent account deactivation.
    </p>

    <h2 className="text-16 fw-800 mt-30">3. For Pet Owners</h2>
    <p className="text-15 text-dark-1">
      - Pet owners do not pay to browse or use Pets24x7 listings and therefore are not eligible for refunds.<br />
      - If a premium service (e.g., personalized consultation or priority bookings) is purchased and not delivered, a refund may be considered under special circumstances.
    </p>

    <h2 className="text-16 fw-800 mt-30">4. How to Request a Refund</h2>
    <p className="text-15 text-dark-1">
      To request a cancellation or refund, please contact us at: <strong>pets24x7.com@gmail.com</strong><br />
      Provide your payment ID, registered phone number, and a brief explanation.<br />
      If approved, refunds will be processed within 7–10 business days via the original payment method.
    </p>

    <h2 className="text-16 fw-800 mt-30">Important Notes</h2>
    <p className="text-15 text-dark-1">
      - Refunds are not provided for dissatisfaction due to lead conversion or service interest, as these may vary by location, demand, and category.<br />
      - All requests are subject to internal review by Pets24x7.
    </p>
  </div>
</TabPanel>
          {/* End  Cancellation & Refund Policy */}

                     <TabPanel>
  <div className="tabs__content js-tabs-content" data-aos="fade">
    <h1 className="text-30 fw-600 mb-15">Terms and Conditions – Pets24x7</h1>
    <h2 className="text-16 fw-500">Effective Date: July 24, 2025</h2>
    <p className="text-15 text-dark-1 mt-5">
      Welcome to <strong>Pets24x7.com</strong> (“Website”). These Terms and Conditions govern your use of our platform,
      services, and tools provided by Pets24x7, a property owned and operated by Psyber Inc.
      <br /><br />
      By accessing or using Pets24x7, you agree to comply with and be bound by the following terms. If you do not agree
      with these terms, please do not use our platform.
    </p>

    <h2 className="text-16 fw-800 mt-30">1. Definitions</h2>
    <p className="text-15 text-dark-1">
      "User" refers to any individual using the platform to search for pet care services.<br />
      "Vendor" refers to any service provider who has listed or intends to list their pet-related services on Pets24x7.<br />
      "We", "Us", "Our" refers to Pets24x7 and its parent company Psyber Inc.<br />
      "Psyber Technologies" refers to the technology and infrastructure service provider supporting the Pets24x7 platform.
    </p>

    <h2 className="text-16 fw-800 mt-30">2. Use of the Platform</h2>
    <p className="text-15 text-dark-1">
      Users must be 18 years or older to register or make payments on the platform.<br />
      Vendors are responsible for the accuracy of their listings, pricing, descriptions, and images.<br />
      Pets24x7 is a marketplace and does not guarantee the quality of services offered by any listed vendor.
    </p>

    <h2 className="text-16 fw-800 mt-30">3. Vendor Listings</h2>
    <p className="text-15 text-dark-1">
      Vendors agree to abide by ethical practices and provide honest, high-quality services.<br />
      Any fake listings, impersonation, or misuse will result in immediate removal and possible legal action.
    </p>

    <h2 className="text-16 fw-800 mt-30">4. Payments and Subscriptions</h2>
    <p className="text-15 text-dark-1">
      All payments for subscriptions or leads are to be made through our secure payment gateway.<br />
      No listing is confirmed until payment is received in full.<br />
      Vendors can cancel subscriptions as per our Cancellation/Refund Policy.
    </p>

    <h2 className="text-16 fw-800 mt-30">5. Intellectual Property</h2>
    <p className="text-15 text-dark-1">
      All content on Pets24x7, including text, design, logos, and software, is owned by Psyber Inc and may not be reused or
      copied without permission.
    </p>

    <h2 className="text-16 fw-800 mt-30">6. Prohibited Activities</h2>
    <p className="text-15 text-dark-1">
      Vendors or users may not use Pets24x7 to spam, scam, misrepresent, or harass others.<br />
      Any abuse of the platform will result in immediate suspension or permanent ban.
    </p>

    <h2 className="text-16 fw-800 mt-30">7. Limitation of Liability</h2>
    <p className="text-15 text-dark-1">
      Pets24x7 is not liable for:<br />
      – Any disputes between users and vendors<br />
      – Losses due to vendor non-performance or user cancellations<br />
      – Indirect or incidental damages from the use of our platform
    </p>

    <h2 className="text-16 fw-800 mt-30">8. Contact and Support</h2>
    <p className="text-15 text-dark-1">
      For queries related to these Terms & Conditions, contact us at <strong>pets24x7care@gmail.com</strong>
    </p>
  </div>
</TabPanel>
          {/* End  General Terms of Use */}

          <TabPanel>
  <div className="tabs__content js-tabs-content" data-aos="fade">
    <h1 className="text-30 fw-600 mb-15">Privacy Policy – Pets24x7</h1>
    <h2 className="text-16 fw-500">Effective Date: July 24, 2025</h2>
    <p className="text-15 text-dark-1 mt-5">
      At <strong>Pets24x7</strong>, we value your privacy and are committed to protecting the personal information you provide. This Privacy Policy explains how we collect, use, and protect your data when you interact with our website, mobile app, or other digital platforms.
    </p>

    <h2 className="text-16 fw-800 mt-30">1. Information We Collect</h2>
    <p className="text-15 text-dark-1">
      <strong>For Pet Owners:</strong><br />
      - Name, email, phone number, location<br />
      - Pet details (type, breed, age), service preferences, appointment requests<br /><br />

      <strong>For Service Providers:</strong><br />
      - Business name, contact info, services offered, pricing<br />
      - Photos, reviews, ratings, and platform engagement analytics<br /><br />

      We also collect data through cookies, analytics tools (e.g., Google Analytics), and session data to improve the user experience.
    </p>

    <h2 className="text-16 fw-800 mt-30">2. How We Use Your Data</h2>
    <p className="text-15 text-dark-1">
      - To connect pet owners with suitable service providers<br />
      - To enable providers to manage inquiries and bookings<br />
      - To enhance our platform functionality and personalize your experience<br />
      - To share offers, updates, or promotional content (only if you opt in)<br /><br />
      <strong>We do not sell your personal data to third parties.</strong>
    </p>

    <h2 className="text-16 fw-800 mt-30">3. Data Security</h2>
    <p className="text-15 text-dark-1">
      We implement industry-standard security measures and encryption to protect your data. All payment transactions are securely processed using trusted gateways.
    </p>

    <h2 className="text-16 fw-800 mt-30">4. Sharing of Information</h2>
    <p className="text-15 text-dark-1">
      - Your contact details are shared with service providers only after you submit a request.<br />
      - Provider profiles are publicly visible to all users.<br />
      - We may share limited data with partners strictly for analytics, verification, or marketing purposes.
    </p>

    <h2 className="text-16 fw-800 mt-30">5. Your Rights</h2>
    <p className="text-15 text-dark-1">
      You can:<br />
      - Access, update, or request deletion of your personal data<br />
      - Opt-out of marketing emails or WhatsApp updates<br />
      - Request a copy of your stored data<br /><br />
      For any requests, email us at <strong>support@pets24x7.in</strong>
    </p>

    <h2 className="text-16 fw-800 mt-30">Third-Party Links</h2>
    <p className="text-15 text-dark-1">
      Pets24x7 may contain links to third-party websites. We are not responsible for their privacy practices or content.
    </p>

    <h2 className="text-16 fw-800 mt-30">Contact Us</h2>
    <p className="text-15 text-dark-1">
      For any privacy-related concerns or questions, contact us at <strong>support@pets24x7.in</strong>
    </p>
  </div>
</TabPanel><TabPanel>
  <div className="tabs__content js-tabs-content" data-aos="fade">
    <h1 className="text-30 fw-600 mb-15">Privacy Policy – Pets24x7</h1>
    <h2 className="text-16 fw-500">Effective Date: July 24, 2025</h2>
    <p className="text-15 text-dark-1 mt-5">
      At <strong>Pets24x7</strong>, we value your privacy and are committed to protecting the personal information you provide. This Privacy Policy explains how we collect, use, and protect your data when you interact with our website, mobile app, or other digital platforms.
    </p>

    <h2 className="text-16 fw-800 mt-30">1. Information We Collect</h2>
    <p className="text-15 text-dark-1">
      <strong>For Pet Owners:</strong><br />
      - Name, email, phone number, location<br />
      - Pet details (type, breed, age), service preferences, appointment requests<br /><br />

      <strong>For Service Providers:</strong><br />
      - Business name, contact info, services offered, pricing<br />
      - Photos, reviews, ratings, and platform engagement analytics<br /><br />

      We also collect data through cookies, analytics tools (e.g., Google Analytics), and session data to improve the user experience.
    </p>

    <h2 className="text-16 fw-800 mt-30">2. How We Use Your Data</h2>
    <p className="text-15 text-dark-1">
      - To connect pet owners with suitable service providers<br />
      - To enable providers to manage inquiries and bookings<br />
      - To enhance our platform functionality and personalize your experience<br />
      - To share offers, updates, or promotional content (only if you opt in)<br /><br />
      <strong>We do not sell your personal data to third parties.</strong>
    </p>

    <h2 className="text-16 fw-800 mt-30">3. Data Security</h2>
    <p className="text-15 text-dark-1">
      We implement industry-standard security measures and encryption to protect your data. All payment transactions are securely processed using trusted gateways.
    </p>

    <h2 className="text-16 fw-800 mt-30">4. Sharing of Information</h2>
    <p className="text-15 text-dark-1">
      - Your contact details are shared with service providers only after you submit a request.<br />
      - Provider profiles are publicly visible to all users.<br />
      - We may share limited data with partners strictly for analytics, verification, or marketing purposes.
    </p>

    <h2 className="text-16 fw-800 mt-30">5. Your Rights</h2>
    <p className="text-15 text-dark-1">
      You can:<br />
      - Access, update, or request deletion of your personal data<br />
      - Opt-out of marketing emails or WhatsApp updates<br />
      - Request a copy of your stored data<br /><br />
      For any requests, email us at <strong>support@pets24x7.in</strong>
    </p>

    <h2 className="text-16 fw-800 mt-30">Third-Party Links</h2>
    <p className="text-15 text-dark-1">
      Pets24x7 may contain links to third-party websites. We are not responsible for their privacy practices or content.
    </p>

    <h2 className="text-16 fw-800 mt-30">Contact Us</h2>
    <p className="text-15 text-dark-1">
      For any privacy-related concerns or questions, contact us at <strong>support@pets24x7.in</strong>
    </p>
  </div>
</TabPanel>
          {/* End  Privacy policy */}
   <TabPanel>
  <div className="tabs__content js-tabs-content" data-aos="fade">
    <h1 className="text-30 fw-600 mb-15">Shipping Policy – Pets24x7</h1>
    {/* <h2 className="text-16 fw-500">Effective Date: [Update if needed]</h2> */}
    <p className="text-15 text-dark-1 mt-5">
      <strong>Note:</strong> Pets24x7 is a service-based digital platform and does not deal with physical goods or product shipments.
      However, as per standard payment gateway compliance, the following policy outlines how our services are delivered.
    </p>

    <h2 className="text-16 fw-800 mt-30">Service Delivery</h2>
    <p className="text-15 text-dark-1">
      Pets24x7 offers digital services such as pet service listings, visibility boosts, and lead generation tools for pet care providers. These services are considered delivered:
      <br /><br />
      - Instantly, for online listing upgrades and promotional features after successful payment<br />
      - Within 24–48 hours, for services that require manual review or approval (e.g., featured listings, priority visibility)
    </p>

    <h2 className="text-16 fw-800 mt-30">Confirmation & Activation</h2>
    <p className="text-15 text-dark-1">
      You will receive a confirmation via email and WhatsApp once your payment is processed.
      <br /><br />
      Subscription plans and premium services are activated on your service provider profile either instantly or within 1–2 business days.
    </p>

    <h2 className="text-16 fw-800 mt-30">No Physical Shipping</h2>
    <p className="text-15 text-dark-1">
      Pets24x7 does not ship any physical goods. All offerings are digital services accessible through our website and supported platforms.
    </p>

    <h2 className="text-16 fw-800 mt-30">Contact Us</h2>
    <p className="text-15 text-dark-1">
      For any questions related to service delivery, feel free to contact us at <strong>pets24x7.com@gmail.com</strong>
    </p>
  </div>
</TabPanel>
          {/* End  Shipping Policy */}

            <TabPanel>
              <div className="tabs__content js-tabs-content" data-aos="fade">
                <h1 className="text-30 fw-600 mb-15">Pricing Policy – Wedeazzy</h1>
                <h2 className="text-16 fw-500">Effective Date: July 24, 2025</h2>
                <p className="text-15 text-dark-1 mt-5">
                  At <strong>Wedeazzy</strong>, we aim to offer transparent, fair, and flexible pricing for all our users and vendors.
                  Our pricing policy is designed to ensure you get value for every rupee spent.
                </p>

                <h2 className="text-16 fw-800 mt-30">For Wedding Vendors (Service Providers)</h2>
                <p className="text-15 text-dark-1">
                  We offer three types of pricing models:
                  <br /><br />
                  <strong>1. Free Listing</strong><br />
                  Vendors can list their business on Wedeazzy at no cost. However, visibility and lead access may be limited.
                  <br /><br />
                  <strong>2. Subscription Plans</strong><br />
                  Vendors can choose from Standard or Premium monthly plans, offering additional benefits like more leads, profile boosts, and higher visibility.
                  <br /><br />
                  <strong>3. Pay-Per-Lead Model</strong><br />
                  Vendors may opt to receive verified leads on a pay-as-you-go basis. Pricing starts from ₹99 per lead depending on the category and city.
                  <br /><br />
                  All prices are inclusive of applicable taxes.
                </p>

                <h2 className="text-16 fw-800 mt-30">For Couples (Users Searching for Services)</h2>
                <p className="text-15 text-dark-1">
                  Wedeazzy is free for users to search, explore, and connect with listed vendors. We do not charge couples any fee for using our platform.
                </p>

                <h2 className="text-16 fw-800 mt-30">Payment Terms</h2>
                <p className="text-15 text-dark-1">
                  All subscription charges are billed monthly or annually, depending on the plan selected.<br />
                  Pay-per-lead charges must be paid before lead contact details are shared.<br />
                  Payments are processed through secure gateways.
                </p>

                <h2 className="text-16 fw-800 mt-30">Contact Us</h2>
                <p className="text-15 text-dark-1">
                  For billing or pricing-related queries, contact <strong>wedeazzy@gmail.com</strong>
                </p>
              </div>
            </TabPanel>
          {/* End  Pricing Policy */}
        </div>
        {/* End col-lg-9 */}
      </div>
    </Tabs>
  );
};

