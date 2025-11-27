import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { CheckCircle, XCircle, Clock, ArrowRight } from "lucide-react";
import { api } from "@/utils/apiProvider";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [paymentStatus, setPaymentStatus] = useState("loading");
  const [paymentData, setPaymentData] = useState(null);
  const [error, setError] = useState("");

  const transactionId = searchParams.get("transactionId");

  useEffect(() => {
    if (!transactionId) {
      setPaymentStatus("error");
      setError("Transaction ID not found in URL");
      return;
    }

    verifyAndFetchTransaction();
  }, [transactionId]);

  const verifyAndFetchTransaction = async () => {
    try {
      // Step 1: Verify status with PhonePe and update DB
      const verifyRes = await axios.get(
        `${api}/api/payment/verify-transaction?transactionId=${transactionId}`
      );

      if (!verifyRes.data.success) {
        setPaymentStatus("error");
        setError("Failed to verify transaction");
        return;
      }

      const verifiedStatus = verifyRes.data.status;

      // Step 2: Fetch the updated transaction
      const response = await axios.get(
        `${api}/api/payment/get-transaction?transactionId=${transactionId}`
      );

      if (response.data.success) {
        const txn = response.data.transaction;
        setPaymentData({
          planName: "Premium", // Update if dynamic
          amount: txn.amount,
          transactionId: txn.merchantTransactionId,
          status: txn.status,
        });
        setPaymentStatus(txn.status.toLowerCase());
      } else {
        setPaymentStatus("error");
        setError("Transaction not found");
      }
    } catch (err) {
      console.error("Error verifying or fetching transaction:", err);
      setPaymentStatus("error");
      setError("Server error while verifying payment");
    }
  };

  const getStatusIcon = () => {
    switch (paymentStatus) {
      case "success":
        return <CheckCircle size={64} color="#10b981" />;
      case "failed":
        return <XCircle size={64} color="#ef4444" />;
      case "loading":
        return <Clock size={64} color="#6b7280" />;
      default:
        return <XCircle size={64} color="#ef4444" />;
    }
  };

  const getStatusMessage = () => {
    switch (paymentStatus) {
      case "success":
        return {
          title: "Payment Successful!",
          message: "Your subscription has been activated successfully.",
          color: "#10b981",
        };
      case "failed":
        return {
          title: "Payment Failed",
          message: "Your payment could not be processed. Please try again.",
          color: "#ef4444",
        };
      case "loading":
        return {
          title: "Verifying Payment...",
          message: "Please wait while we confirm your payment.",
          color: "#6b7280",
        };
      default:
        return {
          title: "Payment Error",
          message: error || "Something went wrong. Please contact support.",
          color: "#ef4444",
        };
    }
  };

  const statusInfo = getStatusMessage();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "24px",
          padding: "48px",
          maxWidth: "500px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          border: "1px solid rgba(0, 0, 0, 0.05)",
        }}
      >
        {/* Status Icon */}
        <div style={{ marginBottom: "24px" }}>{getStatusIcon()}</div>

        {/* Status Title */}
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "700",
            color: statusInfo.color,
            marginBottom: "16px",
          }}
        >
          {statusInfo.title}
        </h1>

        {/* Status Message */}
        <p
          style={{
            fontSize: "1.125rem",
            color: "#64748b",
            marginBottom: "32px",
            lineHeight: "1.6",
          }}
        >
          {statusInfo.message}
        </p>

        {/* Payment Details */}
        {paymentData && paymentStatus === "success" && (
          <div
            style={{
              background: "linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)",
              borderRadius: "16px",
              padding: "24px",
              marginBottom: "32px",
              border: "1px solid rgba(16, 185, 129, 0.2)",
            }}
          >
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: "600",
                color: "#065f46",
                marginBottom: "16px",
              }}
            >
              Subscription Details
            </h3>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "#047857", fontWeight: "500" }}>Plan:</span>
              <span style={{ color: "#065f46", fontWeight: "600" }}>{paymentData.planName}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "#047857", fontWeight: "500" }}>Amount:</span>
              <span style={{ color: "#065f46", fontWeight: "600" }}>₹{paymentData.amount}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#047857", fontWeight: "500" }}>Transaction ID:</span>
              <span style={{ color: "#065f46", fontWeight: "600", fontSize: "0.875rem" }}>
                {paymentData.transactionId}
              </span>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          {paymentStatus === "success" && (
            <button
              onClick={() => navigate("/admin-dashboard/subscription")}
              style={{
                background: "linear-gradient(135deg, #C21E56 0%, #9d174d 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                padding: "14px 24px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(194, 30, 86, 0.3)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Go to Dashboard
              <ArrowRight size={16} />
            </button>
          )}

          {(paymentStatus === "failed" || paymentStatus === "error") && (
            <>
              <button
                onClick={() => navigate("/pricing")}
                style={{
                  background: "linear-gradient(135deg, #C21E56 0%, #9d174d 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px 24px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Try Again
              </button>
              <button
                onClick={() => navigate("/")}
                style={{
                  background: "white",
                  color: "#64748b",
                  border: "1px solid #d1d5db",
                  borderRadius: "12px",
                  padding: "14px 24px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Go Home
              </button>
            </>
          )}

          {paymentStatus === "loading" && (
            <button
              onClick={verifyAndFetchTransaction}
              style={{
                background: "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                padding: "14px 24px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Check Status
            </button>
          )}
        </div>

        {/* Support Link */}
        <div style={{ marginTop: "24px", paddingTop: "24px", borderTop: "1px solid #e5e7eb" }}>
          <p style={{ fontSize: "0.875rem", color: "#9ca3af", marginBottom: "8px" }}>
            Need help? Contact our support team
          </p>
          <a
            href="mailto:wedeazzy@gmail.com"
            style={{
              color: "#C21E56",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "0.875rem",
            }}
          >
            wedeazzy@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
