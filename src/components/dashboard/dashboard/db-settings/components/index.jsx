import React, { useState } from "react";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import PasswordInfo from "./PasswordInfo";
import LocationInfo from "./LocationInfo";
import PersonalInfo from "./PersonalInfo";

const Index = ({ userData, onUserDataUpdate, refreshUserData }) => {
  const tabs = [
    {
      label: "Profile Information",
      content: (
        <PersonalInfo
          userData={userData}
          onUserDataUpdate={onUserDataUpdate}
          refreshUserData={refreshUserData}
        />
      ),
    },
    {
      label: "Address",
      content: (
        <LocationInfo
          userData={userData}
          onUserDataUpdate={onUserDataUpdate}
          refreshUserData={refreshUserData}
        />
      ),
    },
    // you can add PasswordInfo or others later if needed
    // {
    //   label: "Password",
    //   content: <PasswordInfo userData={userData} />
    // }
  ];

  const [tabIndex, setTabIndex] = useState(0);

  return (
    <div style={{ background: "transparent" }}>
      <Tabs
        className="tabs -underline-2 js-tabs"
        selectedIndex={tabIndex}
        onSelect={(index) => setTabIndex(index)}
      >
        <TabList
          style={{
            display: "flex",
            gap: "20px",
            borderBottom: "2px solid #F3F4F6",
            paddingBottom: "0",
            marginBottom: "30px",
          }}
        >
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <button
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "12px 0",
                  fontSize: "16px",
                  fontWeight: tabIndex === index ? "600" : "500",
                  color: tabIndex === index ? "#C21E56" : "#6B7280",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                  borderBottom:
                    tabIndex === index
                      ? "3px solid #C21E56"
                      : "3px solid transparent",
                }}
              >
                {tab.label}
              </button>
            </Tab>
          ))}
        </TabList>

        <div className="tabs__content pt-30 js-tabs-content">
          {tabs.map((tab, index) => (
            <TabPanel
              key={index}
              className={`-tab-item-${index + 1} ${
                tabIndex === index ? "is-tab-el-active" : ""
              }`}
              style={{
                display: tabIndex === index ? "block" : "none",
                animation: tabIndex === index ? "fadeIn 0.3s ease" : "none",
              }}
            >
              {tab.content}
            </TabPanel>
          ))}
        </div>
      </Tabs>
    </div>
  );
};

export default Index;
