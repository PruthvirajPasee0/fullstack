import { useState } from "react";
import { Link } from "react-router-dom";
import MetaComponent from "@/components/common/MetaComponent";
import Header1 from "@/components/header/header-1";
import DefaultFooter from "@/components/footer/default";
import CallToActions from "@/components/common/CallToActions";
import LoginForm from "@/components/common/LoginForm";

const metadata = {
  title: "Login | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

const LogIn = ({role}) => {
  const [isAdminLogin, setIsAdminLogin] = useState(false);
const [selectedRole, setSelectedRole] = useState("user");

  const handleToggleLogin = () => {
    setIsAdminLogin((prev) => !prev);
  };

  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="header-margin"></div>
      <Header1 staticHeader={true} />

      <div
        style={{
          backgroundColor: "#f8f8f8",
          minHeight: "calc(100vh - 160px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            display: "flex",
            maxWidth: "1000px",
            width: "100%",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}
        >
          {/* Left Column - Login Form */}
          <div
            style={{
              flex: 1,
              padding: "40px",
              borderRight: "1px solid #eee",
            }}
          >
            <div
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >
              <h1
                style={{
                  color: "#0057E7",
                  fontSize: "32px",
                  fontWeight: "bold",
                  marginBottom: "10px",
                }}
              >
                PETS24X7
              </h1>

              {/* Dynamic Heading */}
              <h2
                style={{
                  fontSize: "24px",
                  fontWeight: "600",
                  color: "#333",
                  marginBottom: "10px",
                }}
              >
                {isAdminLogin ? "Admin Login" : "Log in to your account"}
              </h2>

              <p
                style={{
                  color: "#666",
                  fontSize: "14px",
                }}
              >
                {!isAdminLogin && (
                  <>
                    Don't have an account yet?{" "}
                    <Link
                      to="/signup"
                      style={{
                        color: "#0057E7",
                        fontWeight: "600",
                        textDecoration: "none",
                      }}
                    >
                      Sign up for free
                    </Link>
                  </>
                )}
                {isAdminLogin && (
                  <span style={{ fontStyle: "italic" }}>
                    Please enter your admin credentials below.
                  </span>
                )}
              </p>
            </div>

            <LoginForm role={isAdminLogin ? "admin" : "user"} />

            <div
              style={{
                marginTop: "30px",
                paddingTop: "20px",
                borderTop: "1px solid #eee",
                textAlign: "center",
                color: "#666",
                fontSize: "14px",
              }}
            >
              <Link
                to="/business-login"
                style={{
                  color: "#0057E7",
                  fontWeight: "600",
                  textDecoration: "none",
                }}
                onClick={() => setIsAdminLogin(false)}
              >
                Business login
              </Link>
            </div>
            <div
              style={{
                paddingTop: "20px",
                textAlign: "center",
                color: "#666",
                fontSize: "14px",
              }}
            >
              <Link
                to="#"
                style={{
                  color: "#0057E7",
                  fontWeight: "600",
                  textDecoration: "none",
                }}
                onClick={handleToggleLogin}
              >
                {isAdminLogin ? "User Login" : "Admin Login"}
              </Link>
            </div>
          </div>

          {/* Right Column - Benefits */}
          <div
            style={{
              flex: 1,
              padding: "40px",
              backgroundImage:
                'url("https://t4.ftcdn.net/jpg/06/32/31/99/360_F_632319981_aSpmgquoAcpHMHR3cGagPEecbCDR3fuG.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              color: "white",
              textAlign: "center",
            }}
          >
            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                zIndex: 1,
              }}
            ></div>

            {/* Content */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                padding: "20px",
                width: "100%",
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <h3
                style={{
                  fontSize: "28px",
                  fontWeight: "600",
                  marginBottom: "20px",
                  textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                EASILY PLAN
              </h3>

              <p
                style={{
                  color: "white",
                  fontSize: "18px",
                  fontWeight: "600",
                  lineHeight: "1.6",
                  marginBottom: "30px",
                  textShadow: "0 3px 6px rgba(0,0,0,0.4)",
                  letterSpacing: "0.5px",
                }}
              >
                All Your Details
                <br />
                <span style={{ color: "#0057E7" }}>on pets24x7</span>
              </p>
            </div>

            {/* Logo */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                marginTop: "auto",
                paddingTop: "20px",
              }}
            >
              <img
                src="/img/logo/logo.png"
                style={{
                  width: "160px",
                  height: "auto",
                }}
                alt="pets24x7 Logo"
              />
            </div>
          </div>
        </div>
      </div>

      <CallToActions />
      <DefaultFooter />
    </>
  );
};

export default LogIn;
