// components/VendorTable.jsx
import React from 'react';
import { FiCreditCard, FiCheckCircle, FiClock, FiXCircle, FiCalendar, FiDownload } from "react-icons/fi";

const VendorTable = ({ transactions, getStatusStyle, handleDownloadInvoice }) => {
  const StatusIcon = ({ status }) => {
    switch (status.toLowerCase()) {
      case 'success':
        return <FiCheckCircle style={{ fontSize: "16px", marginRight: "6px" }} />;
      case 'pending':
        return <FiClock style={{ fontSize: "16px", marginRight: "6px" }} />;
      case 'failed':
        return <FiXCircle style={{ fontSize: "16px", marginRight: "6px" }} />;
      default:
        return <FiCreditCard style={{ fontSize: "16px", marginRight: "6px" }} />;
    }
  };

  const calculateExpiry = (createdDate) => {
    const date = new Date(createdDate);
    date.setDate(date.getDate() + 30);
    return date.toLocaleDateString();
  };

  return (
    <div style={{
      backgroundColor: "white",
      borderRadius: "12px",
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
      overflow: "hidden",
      width: "100%",
      margin: "0 auto",
      maxWidth: "100%"
    }}>
      <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          minWidth: "600px"
        }}>
          <thead>
            <tr style={{ 
              backgroundColor: "#F9FAFB", 
              borderBottom: "1px solid #E5E7EB",
              textAlign: "left"
            }}>
              <th style={{ padding: "12px 16px", fontWeight: "600", fontSize: "14px", width: "40px" }}>#</th>
              <th style={{ padding: "12px 16px", fontWeight: "600", fontSize: "14px", width: "180px" }}>Transaction</th>
              <th style={{ padding: "12px 16px", fontWeight: "600", fontSize: "14px", textAlign: "center", width: "120px" }}>Status</th>
              <th style={{ padding: "12px 16px", fontWeight: "600", fontSize: "14px", width: "150px" }}>Plan & Amount</th>
              <th style={{ padding: "12px 16px", fontWeight: "600", fontSize: "14px", width: "150px" }}>Expiry & Date</th>
              <th style={{ padding: "12px 16px", fontWeight: "600", fontSize: "14px", width: "100px" }}>Invoice</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn, index) => (
              <tr key={txn.id} style={{ 
                borderBottom: "1px solid #E5E7EB",
                ":hover": { backgroundColor: "#F9FAFB" }
              }}>
                <td style={{ padding: "16px", color: "#6B7280", fontSize: "14px" }}>{index + 1}</td>
                <td style={{ padding: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <FiCreditCard style={{ color: "#9CA3AF", flexShrink: 0 }} />
                    <span style={{ 
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: "150px",
                      fontSize: "14px",
                      color: "#111827",
                      display: "inline-block"
                    }}>
                      {txn.merchantTransactionId}
                    </span>
                  </div>
                </td>
                <td style={{ padding: "16px" }}>
                  <div style={{
                    ...getStatusStyle(txn.status),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "20px",
                    padding: "4px 8px",
                    fontSize: "14px",
                    width: "fit-content",
                    margin: "0 auto",
                    maxWidth: "100%",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  }}>
                    <StatusIcon status={txn.status} />
                    {txn.status}
                  </div>
                </td>
                <td style={{ padding: "16px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div style={{
                      color: "#6B7280",
                      fontSize: "14px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    }}>
                      {txn.plan_name}
                    </div>
                    <div style={{
                      fontWeight: "600",
                      color: "#111827",
                      fontSize: "14px"
                    }}>
                      ₹{txn.amount}
                    </div>
                  </div>
                </td>
                <td style={{ padding: "16px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      color: "#6B7280", 
                      fontSize: "14px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    }}>
                      <FiCalendar style={{ marginRight: "6px", flexShrink: 0 }} />
                      {calculateExpiry(txn.created_at)}
                    </div>
                    <div style={{
                      color: "#6B7280",
                      fontSize: "14px"
                    }}>
                      {new Date(txn.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </td>
                <td style={{ padding: "16px" }}>
                  <button 
                    onClick={() => handleDownloadInvoice(txn.merchantTransactionId)} 
                    style={{
                      backgroundColor: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: "#3B82F6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      margin: "0 auto",
                      fontSize: "14px",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      ":hover": { backgroundColor: "#EFF6FF" },
                      width: "100%",
                      overflow: "hidden"
                    }}
                  >
                    <FiDownload />
                    <span>PDF</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VendorTable;