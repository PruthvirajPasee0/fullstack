const TopHeaderFilter = ({ vendors, totalResult, regionName }) => {

  const displayCount =
    totalResult !== undefined && totalResult !== null
      ? totalResult
      : vendors?.length
      ? vendors.length
      : "-";

  return (
    <div className="row y-gap-10 items-center justify-between">
      <div className="col-auto">
        <div className="text-18">
          <span className="fw-500">
             {displayCount} Services in {regionName || "Total"}
          </span>
        </div>
      </div>

      {/* <div className="col-auto">
        <div className="row x-gap-20 y-gap-20">
          <div className="col-auto">
            <button className="button -blue-1 h-40 px-20 rounded-100 bg-blue-1-05 text-15 text-blue-1">
              <i className="icon-up-down text-14 mr-10" />
              Top picks for your search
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
      </div> */}
    </div>
  );
};


export default TopHeaderFilter;

