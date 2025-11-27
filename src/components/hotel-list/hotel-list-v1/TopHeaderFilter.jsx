const TopHeaderFilter = ({
  totalResult,
  regionName,
  onShowTopPicks,
  claimsLoading,
  isTopPicksActive,
}) => {
  return (
    <div className="row y-gap-10 items-center justify-between">
      <div className="col-auto">
        <div className="text-16">
          <span className="fw-500">
            {totalResult} Venues in {regionName !== "" ? regionName : "Total"}
          </span>
        </div>
      </div>

      <div className="col-auto">
        <div className="row x-gap-20 y-gap-20">
          <div className="col-auto">
            <button
              disabled={claimsLoading}
              className={`button -blue-1 h-40 px-20 rounded-100 text-15 ${
                isTopPicksActive
                  ? "bg-blue-1 text-white"
                  : "bg-blue-1-05 text-blue-1"
              }`}
              onClick={onShowTopPicks}
            >
              <i className="icon-up-down text-14 mr-10" />
              {isTopPicksActive ? "Showing Top Picks" : "Top picks for your search"}
            </button>
          </div>

          <div className="col-auto d-none xl:d-block">
            <button
              data-bs-toggle="offcanvas"
              data-bs-target="#listingSidebar"
              className="button -blue-1 h-40 px-20 rounded-100 bg-blue-1-05 text-15 text-blue-1"
            >
              <i className="icon-up-down text-14 mr-10" />
              Filter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeaderFilter;
