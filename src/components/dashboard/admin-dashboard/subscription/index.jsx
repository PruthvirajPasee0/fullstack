// pages/dashboard/IndexPage.jsx
import Sidebar from "../common/Sidebar";
import Header from "../../../header/dashboard-header";
import Footer from "../common/Footer";
import { useEffect, useState } from "react";
import { getHeader } from "@/utils/DOMUtils";
import { api } from "@/utils/apiProvider";
import axios from "axios";
import { FiCreditCard } from "react-icons/fi";
import { toast } from 'react-toastify';
import JoinPricing from "../dashboard/components/JoinPricing";
import VendorTable from "./components/VendorTable";

const IndexPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const payerType = localStorage.getItem("role");
    const userId = localStorage.getItem("userId") || localStorage.getItem(`${payerType}Id`);
    setUserRole(payerType);

const fetchTransactions = async () => {
  try {
    setIsLoading(true);
    let res;

    if (payerType === "admin") {
      res = await axios.get(`${api}/api/payment/get-all-transactions`, {
        headers: getHeader(),
      });
    } else {
      res = await axios.get(`${api}/api/payment/get-transactions`, {
        params: { userId, payerType },
        headers: getHeader(),
      });
    }

    if (res.data.success) {
      setTransactions(res.data.data);
      toast.success("Transactions loaded successfully");
    } else {
      toast.error("Failed to load transactions");
    }
  } catch (err) {
    console.error("Error fetching transactions:", err);
    toast.error("Something went wrong while fetching transactions");
  } finally {
    setIsLoading(false);
  }
};

    if (payerType) fetchTransactions();
    else setIsLoading(false);
  }, []);

  const getStatusStyle = (status) => {
    const baseStyle = {
      padding: "6px 12px",
      borderRadius: "20px",
      fontSize: "14px",
      fontWeight: "500",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px"
    };

    switch (status.toLowerCase()) {
      case 'success':
        return { ...baseStyle, backgroundColor: "#ECFDF5", color: "#065F46" };
      case 'pending':
        return { ...baseStyle, backgroundColor: "#FEF3C7", color: "#92400E" };
      case 'failed':
        return { ...baseStyle, backgroundColor: "#FEE2E2", color: "#B91C1C" };
      default:
        return { ...baseStyle, backgroundColor: "#E0E7FF", color: "#3730A3" };
    }
  };

  const handleDownloadInvoice = async (transactionId) => {
    if (!transactionId) return toast.error('Invalid transaction ID');

    const downloadUrl = `${api}/api/invoice/download-invoice?transactionId=${transactionId}`;

    try {
      const response = await fetch(downloadUrl);
      if (!response.ok) throw new Error('Failed to download invoice');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `Invoice_${transactionId}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success('Invoice downloaded successfully!');
    } catch (error) {
      console.error('Invoice download failed:', error);
      toast.error('Unable to download invoice. Try again later.');
    }
  };

  return (
    <>
      <div className="header-margin"></div>
      <Header />
      <div className="dashboard" style={{ minHeight: "100vh" }}>
        <div className="dashboard__sidebar bg-white scroll-bar-1">
          <Sidebar />
        </div>
        <div className="dashboard__main">
          <div className="dashboard__content" style={{
            backgroundColor: "#F9FAFB",
            minHeight: "calc(100vh - 80px)",
            paddingBottom: "60px",
            overflowX: "hidden"
          }}>
            <div style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "40px 20px",
              width: "100%"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "32px",
                flexWrap: "wrap",
                gap: "16px"
              }}>
                <h1 style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  color: "#111827",
                  margin: 0
                }}>
                  Transaction History
                </h1>
              </div>

              {isLoading ? (
                <div style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "300px"
                }}>
                  <div style={{
                    width: "50px",
                    height: "50px",
                    border: "4px solid #E5E7EB",
                    borderTopColor: "#3B82F6",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite"
                  }}></div>
                </div>
              ) : transactions.length > 0 ? (
                <VendorTable
                  transactions={transactions}
                  getStatusStyle={getStatusStyle}
                  handleDownloadInvoice={handleDownloadInvoice}
                />
              ) : (
                <div style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  padding: "40px",
                  textAlign: "center",
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)"
                }}>
                  <div style={{
                    width: "80px",
                    height: "80px",
                    backgroundColor: "#F3F4F6",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px"
                  }}>
                    <FiCreditCard style={{ fontSize: "32px", color: "#9CA3AF" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>
                    No transactions found
                  </h3>
                  <p style={{ color: "#6B7280", marginBottom: "20px" }}>
                    You haven't made any transactions yet.
                  </p>
                  {(userRole === "vendor-user" || userRole === "venue-user") && (
                    <JoinPricing />
                  )}
                </div>
              )}
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default IndexPage;
