import { useState } from "react";
import axios from "axios";
import Papa from "papaparse";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import { toast } from 'react-toastify';

const EmailSender = () => {
  const [mode, setMode] = useState("single");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [pastedEmails, setPastedEmails] = useState("");
  const [isSending, setIsSending] = useState(false);

  const parsePastedEmails = () => {
    return pastedEmails
      .split(/[\n,]+/)
      .map((e) => e.trim())
      .filter(Boolean);
  };

  const parseCSVFile = (file) => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        complete: (results) => {
          const emailsArray = results.data
            .flat()
            .map((e) => String(e).trim())
            .filter(Boolean);
          resolve(emailsArray);
        },
        error: (err) => reject(err),
      });
    });
  };

const handleSendEmail = async () => {
  if (!subject?.trim() || !message?.trim()) {
    toast.error("Please fill out Subject and Message.");
    return;
  }

  try {
    setIsSending(true);

    if (mode === "single") {
      if (!email?.trim()) {
        toast.error("Please enter an email.");
        setIsSending(false);
        return;
      }

      const response = await axios.post(`${api}/api/auth/send-custom-email`, {
        email,
        subject,
        message,
      });

      if (response.status === 200) {
        toast.success(`Email successfully sent to ${email}.`);
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } else {
      if (!file && !pastedEmails.trim()) {
        toast.error("Upload a CSV/TXT file or paste emails.");
        setIsSending(false);
        return;
      }

      let emailsArray = [];
      if (file) emailsArray = await parseCSVFile(file);
      else emailsArray = parsePastedEmails();

      if (!emailsArray.length) {
        toast.error("No valid emails found.");
        setIsSending(false);
        return;
      }

      const response = await axios.post(`${api}/api/auth/send-bulk-email`, {
        emails: emailsArray,
        subject,
        message,
      });

      if (response.data?.success) {
        const { total, sent, failed } = response.data;
        toast.success(`Bulk email complete. Sent: ${sent}/${total}. Failed: ${failed}.`);
        setFile(null);
        setPastedEmails("");
      }
    }
  } catch (error) {
    const errMsg =
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Failed to send email.";
    toast.error(errMsg);
  } finally {
    setIsSending(false);
  }
};

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '32px',
      backgroundColor: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
    }}>
      <h1 style={{
        color: '#1a1a1a',
        fontSize: '28px',
        fontWeight: '600',
        marginBottom: '32px',
        textAlign: 'center'
      }}>
        Send Custom Emails
      </h1>

      {/* Mode Selector */}
      <div style={{
        display: 'flex',
        gap: '16px',
        marginBottom: '24px',
        borderBottom: '1px solid #eee',
        paddingBottom: '16px'
      }}>
        <button
          onClick={() => setMode("single")}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            background: mode === 'single' ? '#0057E7' : '#f5f5f5',
            color: mode === 'single' ? 'white' : '#555',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            ':hover': {
              background: mode === 'single' ? '#0057E7' : '#eaeaea'
            }
          }}
        >
          Single Email
        </button>
        <button
          onClick={() => setMode("bulk")}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            background: mode === 'bulk' ? '#0057E7' : '#f5f5f5',
            color: mode === 'bulk' ? 'white' : '#555',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            ':hover': {
              background: mode === 'bulk' ? '#0057E7' : '#eaeaea'
            }
          }}
        >
          Bulk Emails
        </button>
      </div>

      {/* Email Input */}
      {mode === "single" && (
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            color: '#555',
            fontWeight: '500'
          }}>
            Recipient Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '16px',
              transition: 'border 0.2s ease',
              ':focus': {
                outline: 'none',
                borderColor: '#0057E7',
                boxShadow: '0 0 0 2px rgba(194, 30, 86, 0.2)'
              }
            }}
            placeholder="recipient@example.com"
          />
        </div>
      )}

      {/* Bulk Input */}
      {mode === "bulk" && (
        <>
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#555',
              fontWeight: '500'
            }}>
              Upload CSV/TXT File
            </label>
            <div style={{
              border: '2px dashed #ddd',
              borderRadius: '8px',
              padding: '24px',
              textAlign: 'center',
              backgroundColor: '#fafafa',
              transition: 'all 0.2s ease',
              ':hover': {
                borderColor: '#0057E7'
              }
            }}>
              <input
                type="file"
                accept=".csv,.txt"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                style={{
                  position: 'absolute',
                  width: '1px',
                  height: '1px',
                  padding: '0',
                  margin: '-1px',
                  overflow: 'hidden',
                  clip: 'rect(0,0,0,0)',
                  border: '0'
                }}
                id="file-upload"
              />
              <label htmlFor="file-upload" style={{
                display: 'inline-block',
                padding: '8px 16px',
                backgroundColor: '#0057E7',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'background 0.2s ease',
                ':hover': {
                  backgroundColor: '#a81a4a'
                }
              }}>
                Choose File
              </label>
              <p style={{
                marginTop: '12px',
                color: '#777',
                fontSize: '14px'
              }}>
                {file ? file.name : 'No file selected'}
              </p>
              <p style={{
                marginTop: '8px',
                color: '#999',
                fontSize: '13px'
              }}>
                CSV or TXT file with one email per line
              </p>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#555',
              fontWeight: '500'
            }}>
              Or Paste Emails
            </label>
            <textarea
              value={pastedEmails}
              onChange={(e) => setPastedEmails(e.target.value)}
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '12px 16px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                transition: 'border 0.2s ease',
                ':focus': {
                  outline: 'none',
                  borderColor: '#0057E7',
                  boxShadow: '0 0 0 2px rgba(194, 30, 86, 0.2)'
                }
              }}
              placeholder="email1@example.com, email2@example.com"
            />
            <p style={{
              marginTop: '8px',
              color: '#999',
              fontSize: '13px'
            }}>
              Separate emails with commas or new lines
            </p>
          </div>
        </>
      )}

      {/* Subject */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{
          display: 'block',
          marginBottom: '8px',
          color: '#555',
          fontWeight: '500'
        }}>
          Subject
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 16px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '16px',
            transition: 'border 0.2s ease',
            ':focus': {
              outline: 'none',
              borderColor: '#0057E7',
              boxShadow: '0 0 0 2px rgba(194, 30, 86, 0.2)'
            }
          }}
          placeholder="Email subject"
        />
      </div>

      {/* Message */}
      <div style={{ marginBottom: '32px' }}>
        <label style={{
          display: 'block',
          marginBottom: '8px',
          color: '#555',
          fontWeight: '500'
        }}>
          Message
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            width: '100%',
            minHeight: '180px',
            padding: '12px 16px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '16px',
            transition: 'border 0.2s ease',
            ':focus': {
              outline: 'none',
              borderColor: '#0057E7',
              boxShadow: '0 0 0 2px rgba(194, 30, 86, 0.2)'
            }
          }}
          placeholder="Write your email message here..."
        />
      </div>

      {/* Send Button */}
      <button
        onClick={handleSendEmail}
        disabled={isSending}
        style={{
          width: '100%',
          padding: '14px 24px',
          backgroundColor: '#0057E7',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          ':hover': {
            backgroundColor: '#a81a4a'
          },
          ':disabled': {
            backgroundColor: '#d1d5db',
            cursor: 'not-allowed'
          }
        }}
      >
        {isSending ? (
          <>
            <svg style={{
              width: '20px',
              height: '20px',
              marginRight: '8px',
              animation: 'spin 1s linear infinite'
            }} viewBox="0 0 24 24">
              <path fill="currentColor" d="M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z" />
            </svg>
            Sending...
          </>
        ) : (
          <>
            <svg style={{
              width: '20px',
              height: '20px',
              marginRight: '8px'
            }} viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {mode === 'single' ? 'Send Email' : 'Send Bulk Emails'}
          </>
        )}
      </button>
    </div>
  );
};

export default EmailSender;