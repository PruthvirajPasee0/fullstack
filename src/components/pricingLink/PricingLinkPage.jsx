import { useState } from "react"
import { X, CreditCard, Shield, CheckCircle } from "lucide-react"
import axios from "axios"
import PricingConfirmation from "./PricingConfirmation"
import PricingHero from "./PricingHero"
import PricingEnterprise from "./PricingEnterprise"
import PricingTrustIndicator from "./PricingTrustIndicator"
import plans from "@/data/pricingPlan"
import PricingCards from "./PricingCards"
import PricingToggle from "./PricingToggle"
import { api } from "@/utils/apiProvider"
import { toast } from "react-toastify";

const PricingPage = () => {
  const [hoveredCard, setHoveredCard] = useState(null)
  const [hoveredTooltip, setHoveredTooltip] = useState(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showModal, setShowModal] = useState(false);
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    mobile: "",
  })

  const handlePlanSelection = (plan) => {
    if (plan.isFree) {
      // Handle free plan signup directly
      handleFreeSignup(plan)
    } else if (plan.cta === "Contact Sales") {
      // Handle enterprise plan contact
      handleContactSales(plan)
    } else {
      // Show payment confirmation modal
      setSelectedPlan(plan)
      setShowPaymentModal(true)
    }
  }

  const handleFreeSignup = (plan) => {
    // Redirect to registration or handle free signup
    console.log("Free plan signup:", plan.name)
    window.location.href = "/registration"
  }

  const handleContactSales = (plan) => {
    // Handle enterprise plan contact
    console.log("Contact sales for:", plan.name)
    window.location.href = "mailto:wedeazzy@gmail.com?subject=Enterprise Plan Inquiry"
  }

const handlePaymentConfirmation = async () => {
  if (!selectedPlan) return;

  if (!userDetails.name || !userDetails.email) {
    toast.warning("Please fill in your name and email");
    return;
  }

  setIsProcessing(true);

  try {
    const amount = Number.parseInt(
      selectedPlan.price.replace("₹", "").replace(",", "")
    );

    const payerType = localStorage.getItem("role");

    const userId =
      localStorage.getItem("userId") || localStorage.getItem(`${payerType}Id`);

    if (!userId) {
      toast.error("User ID not found. Please log in again.");
      setIsProcessing(false);
      return;
    }

    const response = await axios.post(`${api}/api/payment/create-order`, {
      planName: selectedPlan.name,
      amount: amount,
      userEmail: userDetails.email,
      userName: userDetails.name,
      userMobile: userDetails.mobile,
      payerType,
      userId,
    });

    if (response.data.success) {
      toast.success("Redirecting to payment gateway...");
      window.location.href = response.data.data.paymentUrl;
    } else {
      throw new Error(response.data.message || "Payment initiation failed");
    }
  } catch (error) {
    console.error("Payment initiation failed:", error);
    toast.error("Payment initiation failed. Please try again.");
  } finally {
    setIsProcessing(false);
  }
};


  const closeModal = () => {
    if (!isProcessing) {
      setShowPaymentModal(false)
      setSelectedPlan(null)
      setUserDetails({ name: "", email: "", mobile: "" })
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Payment Confirmation Modal */}
      {showPaymentModal && (
        <PricingConfirmation
          closeModal={closeModal} 
          selectedPlan={selectedPlan}
          userDetails={userDetails}
          setUserDetails={setUserDetails}
          handlePaymentConfirmation={handlePaymentConfirmation}
          isProcessing={isProcessing}
        />
      )}

      {/* Add CSS animation for spinner */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {/* Hero Section */}
      <PricingHero/>

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 20px",
        }}
      >
        {/* Pricing Toggle */}
       <PricingToggle/>

        {/* Pricing Cards */}
        <PricingCards
          hoveredCard={hoveredCard}
          setHoveredCard={setHoveredCard}
          hoveredTooltip={hoveredTooltip}
          setHoveredTooltip={setHoveredTooltip}
          handlePlanSelection={handlePlanSelection}
        />        

        {/* Enterprise Section - IMPROVED READABILITY */}
        <PricingEnterprise/>

        {/* Trust Indicators */}
        <PricingTrustIndicator/>
      </div>
    </div>
  )
}

export default PricingPage
