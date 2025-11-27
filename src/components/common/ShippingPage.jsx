import { Tab, Tabs, TabList, TabPanel } from "react-tabs";

export const ShippingPage = () => {
  return (
    <Tabs>
      <div className="row y-gap-30">
        <div className="col-lg-3">
          <div className="px-30 py-30 rounded-4 border-light">
            <TabList className="tabs__controls row y-gap-10 js-tabs-controls">
              <Tab className="col-12 tabs__button js-tabs-button">
                Shipping Policy
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Terms and Conditions
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Privacy policy
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Pricing Policy
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Cancellation & Refund Policy
              </Tab>
            </TabList>
          </div>
        </div>
        {/* End .col-lg-3 */}

        <div className="col-lg-9">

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
    <h1 className="text-30 fw-600 mb-15">Pricing Policy – Pets24x7</h1>
    {/* <h2 className="text-16 fw-500">Effective Date: August 2, 2025</h2> */}
    <p className="text-15 text-dark-1 mt-5">
      At <strong>Pets24x7</strong>, we are committed to offering clear, affordable, and value-driven pricing for both pet care professionals and pet owners. Our pricing policy ensures transparency and flexibility at every step.
    </p>

    <h2 className="text-16 fw-800 mt-30">For Pet Service Providers</h2>
    <p className="text-15 text-dark-1">
      We offer the following pricing options:
      <br /><br />
      <strong>1. Free Listing</strong><br />
      Pet care businesses can list their services on Pets24x7 at no cost. Basic visibility and access to general inquiries are included.
      <br /><br />
      <strong>2. Premium Plans</strong><br />
      Service providers can subscribe to monthly or annual premium plans to unlock features like enhanced visibility, featured placements, and priority leads.
      <br /><br />
      <strong>3. Pay-Per-Lead</strong><br />
      Choose to pay only for verified customer leads. Pricing starts from ₹99 per lead based on service type and location.
      <br /><br />
      All prices include applicable GST and service charges.
    </p>

    <h2 className="text-16 fw-800 mt-30">For Pet Owners (Users Searching for Services)</h2>
    <p className="text-15 text-dark-1">
      Pets24x7 is completely free for pet owners to explore services, compare providers, and connect with them directly. We do not charge any platform fee to pet owners.
    </p>

    <h2 className="text-16 fw-800 mt-30">Payment Terms</h2>
    <p className="text-15 text-dark-1">
      Subscription plans are billed monthly or yearly, depending on the chosen plan.<br />
      Pay-per-lead services require advance payment before lead details are shared.<br />
      All payments are processed securely via our integrated payment gateways.
    </p>

    <h2 className="text-16 fw-800 mt-30">Contact Us</h2>
    <p className="text-15 text-dark-1">
      For any queries related to pricing or payments, feel free to reach out to us at <strong>pets24x7care@gmail.com</strong>
    </p>
  </div>
</TabPanel>
          {/* End  Pricing Policy */}

            <TabPanel>
              <div className="tabs__content js-tabs-content" data-aos="fade">
                <h1 className="text-30 fw-600 mb-15">Cancellation & Refund Policy – Wedeazzy</h1>
                <h2 className="text-16 fw-500">Effective Date: July 24, 2025</h2>

                <p className="text-15 text-dark-1 mt-5">
                  At <strong>Wedeazzy</strong>, we strive to ensure that our users and vendors have a smooth and trustworthy experience.
                  This Cancellation & Refund Policy outlines our position regarding subscription fees, pay-per-lead payments, and other platform-related charges.
                </p>

                <h2 className="text-16 fw-800 mt-30">1. For Vendors</h2>
                <p className="text-15 text-dark-1">
                  <strong>Subscription Plans (Standard / Premium)</strong><br />
                  - Vendors may cancel their subscription at any time.<br />
                  - If cancellation is made within 7 days of purchase, a full refund may be processed, provided no leads or services were used.<br />
                  - After 7 days or once services (like leads, boosts, etc.) are used, no refund will be issued.
                  <br /><br />
                  <strong>Pay-Per-Lead Purchases</strong><br />
                  - All lead payments are non-refundable once the lead contact information is shared.<br />
                  - In case the lead is found to be invalid (wrong number or fake inquiry), vendors can report it within 48 hours for replacement or credit review.
                </p>

                <h2 className="text-16 fw-800 mt-30">2. Service Termination by Wedeazzy</h2>
                <p className="text-15 text-dark-1">
                  Wedeazzy reserves the right to suspend or terminate any vendor account for violation of platform rules or misuse. In such cases:<br />
                  - No refund will be issued for the remaining subscription duration.<br />
                  - Misleading listings, fake reviews, or spamming users may result in permanent removal.
                </p>

                <h2 className="text-16 fw-800 mt-30">3. For Users (Couples)</h2>
                <p className="text-15 text-dark-1">
                  - Users do not pay to use Wedeazzy and hence are not eligible for refunds.<br />
                  - If a paid service like premium vendor consultation is purchased (when applicable), a refund may be considered in special cases where service is not delivered.
                </p>

                <h2 className="text-16 fw-800 mt-30">4. How to Request a Refund</h2>
                <p className="text-15 text-dark-1">
                  To request a cancellation or refund, contact us at: <strong>wedeazzy@gmail.com</strong><br />
                  Include your payment ID, registered phone number, and a brief reason.<br />
                  Refunds, if approved, are credited within 7–10 business days via the original payment method.
                </p>

                <h2 className="text-16 fw-800 mt-30">Important Notes</h2>
                <p className="text-15 text-dark-1">
                  - Refunds will not be issued due to vendor dissatisfaction with platform traffic or lead conversion, as these vary by category and region.<br />
                  - All requests are subject to Wedeazzy’s internal review and approval process.
                </p>
              </div>
            </TabPanel>
          {/* End  Cancellation & Refund Policy */}
        </div>
        {/* End col-lg-9 */}
      </div>
    </Tabs>
  );
};

