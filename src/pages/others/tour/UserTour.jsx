import React, { useState } from 'react';
import Joyride from 'react-joyride';
import AskTourModal from './AskTourModal';

const TOUR_STORAGE_KEY = 'pets24x7_user_tour_status';

const UserTour = () => {
  const [runTour, setRunTour] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [showAskModal, setShowAskModal] = useState(true);

  const steps = [
    {
      target: '.navbar',
      content: <div>Welcome to Pets24x7! Use this nav to explore.</div>,
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '.venues-listing',
      content: <div>Browse premium pet clinics here.</div>,
      placement: 'right',
    },
    {
      target: '.vendor-cards',
      content: <div>Meet top pet services with real reviews.</div>,
      placement: 'top',
    },
  ];

  const handleAccept = () => {
    setShowAskModal(false);
    setRunTour(true);
    localStorage.setItem(TOUR_STORAGE_KEY, 'started');
  };

  const handleDecline = () => {
    setShowAskModal(false);
    setRunTour(false);
    localStorage.setItem(TOUR_STORAGE_KEY, 'skipped');
  };

  const handleTourCallback = (data) => {
    const { status, index, type } = data;
    if (['finished', 'skipped'].includes(status)) {
      setRunTour(false);
      localStorage.setItem(TOUR_STORAGE_KEY, status);
    } else if (type === 'step:after') {
      setStepIndex(index + 1);
    }
  };

  return (
    <>
      {showAskModal && (
        <AskTourModal
          onDecline={handleDecline}   
          onAccept={handleAccept}
        />
      )}
      <Joyride
        steps={steps}
        run={runTour}
        continuous
        scrollToFirstStep
        showProgress
        showSkipButton
        stepIndex={stepIndex}
        callback={handleTourCallback}
        styles={{
          options: {
            zIndex: 10000,
            primaryColor: '#0057E7',
            textColor: '#1a202c',
            backgroundColor: '#ffffff',
            overlayColor: 'rgba(0, 0, 0, 0.5)',
          },
        }}
        locale={{
          back: 'Back',
          close: 'Close',
          last: 'Finish',
          next: 'Next',
          skip: 'Skip Tour',
        }}
      />
    </>
  );
};

export default UserTour;