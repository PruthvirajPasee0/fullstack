import CallToActions from "@/components/common/CallToActions";
import Header1 from "@/components/header/header-1";
import DefaultFooter from "@/components/footer/default";
import LoginWithSocial from "@/components/common/LoginWithSocial";
import SignUpForm from "@/components/common/SignUpForm";
import MetaComponent from "@/components/common/MetaComponent";
import { Link } from "react-router-dom";

const metadata = {
  title: "Sign Up | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

const SignUp = () => {
  // Main container style
  const containerStyle = {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  };

  // Hero section with background image
  const heroStyle = {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: "url('https://www.cdc.gov/healthy-pets/media/images/2024/04/couple-dogs.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "80px 20px",
  };

  // Overlay for better text readability
  const overlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  };

  // Content container
  const contentStyle = {
    position: "relative",
    zIndex: 2,
    maxWidth: "1200px",
    width: "100%",
    margin: "0 auto",
  };

  // Form container
  const formContainerStyle = {
    maxWidth: "500px",
    margin: "0 auto",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderRadius: "12px",
    padding: "40px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
  };

  // Header styles
  const headerStyle = {
    textAlign: "center",
    marginBottom: "30px",
  };

  const titleStyle = {
    fontSize: "32px",
    fontWeight: "700",
    color: "#0057E7",
    marginBottom: "10px",
  };

  const subtitleStyle = {
    fontSize: "16px",
    color: "#666",
  };

  // Footer links
  const footerLinkStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "50px",
    color: "#0057E7",
    fontWeight: "600",
    textDecoration: "none",
    transition: "all 0.3s ease",
  };

  const footerLinkHoverStyle = {
    textDecoration: "underline",
    transform: "translateY(-2px)",
  };

  // Terms text
  const termsStyle = {
    textAlign: "center",
    fontSize: "14px",
    color: "#666",
    lineHeight: "1.6",
    marginTop: "20px",
  };

  return (
    <div style={containerStyle}>
      <MetaComponent meta={metadata} />
      <div className="header-margin"></div>
      <Header1 staticHeader={true} />

      <section style={heroStyle}>
        <div style={overlayStyle}></div>
        <div style={contentStyle}>
          <div style={formContainerStyle}>
            <div style={headerStyle}>
              <h2 style={titleStyle}>Create Your Account</h2>
              <p style={subtitleStyle}>Join Pets24x7 to connect with pet lovers</p>
            </div>

            <SignUpForm />

            <div style={{ marginTop: "30px" }}>
              <Link
                to="/registration"
                style={footerLinkStyle}
                onMouseEnter={(e) => {
                  e.target.style = { ...footerLinkStyle, ...footerLinkHoverStyle };
                }}
                onMouseLeave={(e) => {
                  e.target.style = footerLinkStyle;
                }}
              >
                Business Registration
              </Link>
              
              <p style={termsStyle}>
                By creating an account, you agree to our Terms of Service and Privacy Statement.
              </p>
            </div>
          </div>
        <div className="registration-footer">
            <h2>PETS24x7</h2>
            <p className="tagline">Your Partner in Pet Care</p>
            <h3>Join Pets24x7 Today!</h3>
            <p className="description">
              Create your free account to explore trusted pet care services, book appointments, 
              and manage everything with ease. From grooming to veterinary care, Pets24x7 
              helps you connect with the best professionals to keep your pets happy and healthy.
            </p>
            <a href="#" className="learn-more">Discover Pet Services</a>
          </div>
        </div>
      </section>

      <CallToActions />
      <DefaultFooter />
    </div>
  );
};

export default SignUp;