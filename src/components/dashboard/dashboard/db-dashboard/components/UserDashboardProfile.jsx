const DashboardProfileCard = () => {
  return (
    <div style={{
      display: 'flex',
      background: '#fff',
      borderRadius: '18px',
      boxShadow: '0 2px 16px 0 rgba(0,0,0,0.11)',
      padding: '0',
      fontFamily: 'Inter, Arial, sans-serif',
      width: '980px',
      minHeight: '215px',
      alignItems: 'stretch',
      margin: '0 auto'
    }}>
      {/* Left: Welcome + Image */}
      <div style={{
        width: '280px',
        minWidth: '280px',
        padding: '32px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: '#F8F8F8',
        borderTopLeftRadius: '18px',
        borderBottomLeftRadius: '18px',
        position: 'relative'
      }}>
        {/* profile image */}
        <div style={{
          width: '92px',
          height: '120px',
          borderRadius: '12px',
          overflow: 'hidden',
          marginBottom: '16px',
          alignSelf: 'center',
          background: '#e6e6e6'
        }}>
          {/* Replace src with actual image if needed */}
          <img
            alt="profile"
            src="https://cdn.pixabay.com/photo/2016/11/29/09/16/beautiful-1867728_960_720.jpg"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ fontWeight: 600, fontSize: '26px', marginBottom: '8px', color: '#181818' }}>
          Hello Maria!
        </div>
        <div style={{ fontSize: '15px', color: '#676769', marginBottom: '24px', lineHeight: 1.5 }}>
          Add a detailed profile to get personalised suggestions
        </div>
        <button style={{
          background: '#C21E56',
          color: 'white',
          border: 'none',
          borderRadius: '7px',
          padding: '10px',
          fontWeight: 700,
          width: '100%',
          fontSize: '16px',
          cursor: 'pointer'
        }}>
          Set Up Profile
        </button>
      </div>
      {/* Right: Summary Cards */}
      <div style={{
        display: 'flex',
        flex: 1,
        padding: 0,
        minWidth: 0,
        gap: '10px'
      }}>
        {/* WEDDING */}
        <div style={{
          flex: '1 1 0%',
          padding: '30px 28px',
          borderRight: '1px solid #EEE',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minWidth: 0
        }}>
          <div style={{ fontSize: '13px', fontWeight: 500, color: '#9B9797', marginBottom: '6px' }}>
            Upcoming
          </div>
          <div style={{ fontSize: '19px', fontWeight: 700, marginBottom: '10px', color: '#181818' }}>
            Wedding
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '6px' }}>
            <span style={{
              fontSize: '58px',
              fontWeight: 700,
              color: '#C0994E',
              letterSpacing: '-2px',
              marginRight: 6
            }}>150</span>
            <span style={{
              color: '#C0994E',
              fontSize: '23px',
              fontWeight: 500,
              marginLeft: '-5px'
            }}>Days</span>
          </div>
          <div style={{
            fontSize: '15px',
            color: '#888',
            marginTop: '3px',
            display: 'flex',
            alignItems: 'center'
          }}>
            {/* 📅 = calendar emoji */}
            <span role="img" aria-label="calendar" style={{ marginRight: '6px', fontSize: '15px' }}>📅</span>
            06/12/2025
          </div>
        </div>
        {/* BUDGET */}
        <div style={{
          flex: '1 1 0%',
          padding: '30px 28px',
          borderRight: '1px solid #EEE',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div style={{ fontSize: '16px', fontWeight: 600, color: '#181818', marginBottom: '10px' }}>
            Budget
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', marginBottom: '5px' }}>
            <span style={{
              fontSize: '54px',
              fontWeight: 700,
              color: '#C21E56',
              marginRight: '2px'
            }}>40</span>
            <span style={{ color: '#C21E56', fontSize: '27px', fontWeight: 600 }}>%</span>
            <span style={{
              color: '#B7B7B7',
              fontWeight: 600,
              fontSize: '20px',
              marginBottom: '4px',
              marginLeft: '6px'
            }}>Spent</span>
          </div>
          <div style={{
            fontSize: '15px',
            color: '#888',
            display: 'flex',
            alignItems: 'center'
          }}>
            {/* 💵 = money emoji */}
            <span role="img" aria-label="budget" style={{ marginRight: '6px', fontSize: '15px' }}>💵</span>
            $20k
          </div>
        </div>
        {/* GUEST LIST */}
        <div style={{
          flex: '1 1 0%',
          padding: '30px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '5px'
          }}>
            <span style={{ fontSize: '15px', color: '#9B9797', fontWeight: 500 }}>
              Upcoming
            </span>
            <span
              style={{
                color: '#C21E56',
                fontWeight: 600,
                fontSize: '14px',
                textDecoration: 'underline',
                cursor: 'pointer'
              }}
            >
              View All Tasks
            </span>
          </div>
          <div style={{ fontSize: '27px', fontWeight: 800, marginBottom: '12px', color: '#181818' }}>
            Guest List
          </div>
          <div style={{ fontSize: '15px', color: '#2E3782', marginBottom: '7px', fontWeight: 600, letterSpacing: '0.2px' }}>
            VVIP, VIP Guest
          </div>
          <div style={{ fontSize: '15px', color: '#181818', marginBottom: '16px' }}>
            Family & Friends
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '8px' }}>
            {/* 👤 ~ number of tasks/guests, just use emoji as icon */}
            <button style={{
              padding: '6px 9px',
              borderRadius: '8px',
              background: '#FDD5E5',
              border: 'none',
              color: '#C21E56',
              fontWeight: 700,
              marginRight: '5px',
              fontSize: '15px',
              cursor: 'pointer'
            }}>8</button>
            <button style={{
              padding: '6px 9px',
              borderRadius: '8px',
              background: '#FDD5E5',
              border: 'none',
              color: '#C21E56',
              fontWeight: 700,
              fontSize: '15px',
              cursor: 'pointer'
            }}>
              <span role="img" aria-label="people">👥</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
};

export default DashboardProfileCard;
