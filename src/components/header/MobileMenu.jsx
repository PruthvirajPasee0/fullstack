import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import {
  homeItems,
  blogItems,
  pageItems,
  categorieMobileItems,
  categorieMegaMenuItems,
  adminDashboardItems,
  userDashboardItems,
} from "../../data/mainMenuData";
import { isActiveLink } from "../../utils/linkActiveChecker";
import Social from "../common/social/Social";
import ContactInfo from "./ContactInfo";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { isLoggedInUser } from "@/utils/DOMUtils";

const MobileMenu = () => {
  const { pathname } = useLocation();

  const [isActiveParent, setIsActiveParent] = useState(false);
  const [isActiveNestedParentTwo, setisActiveNestedParentTwo] = useState(false);
  const [isActiveNestedParent, setisActiveNestedParent] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    setIsLoggedIn(isLoggedInUser());
    const role = localStorage.getItem("role");
    setUserRole(role);
  }, []);

  useEffect(() => {
    categorieMegaMenuItems.map((megaMenu) => {
      megaMenu?.menuCol?.map((megaCol) => {
        megaCol?.menuItems?.map((item) => {
          item?.menuList?.map((list) => {
            if (list.routePath?.split("/")[1] == pathname.split("/")[1]) {
              setIsActiveParent(true);
              setisActiveNestedParentTwo(item?.title);
              setisActiveNestedParent(megaMenu?.id);
            }
          });
        });
      });
    });
  }, []);

  return (
    <>
      <div className="pro-header d-flex align-items-center justify-between border-bottom-light">
        <Link to="/">
          <img src="/img/logo/logo.png" alt="brand" />
        </Link>
        {/* End logo */}

        <div
          className="fix-icon"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        >
          <i className="icon icon-close"></i>
        </div>
        {/* icon close */}
      </div>
      {/* End pro-header */}

      <Sidebar width="400" backgroundColor="#fff">
        <Menu>
          <MenuItem
            onClick={() => navigate("/home")}
            className={pathname === "/home" ? "menu-active-link" : ""}
          >
            Home
          </MenuItem>
          {/* End  All Home Menu */}

          {/* <SubMenu
            label="Categories"
            className={isActiveParent ? "menu-active-link" : ""}
          >
            {categorieMobileItems.map((item) => (
              <SubMenu
                label={item.title}
                key={item.id}
                className={
                  isActiveNestedParent == item.id
                    ? "menu-active-link"
                    : "inactive-menu"
                }
              >
                {item.menuItems.map((single) => (
                  <SubMenu
                    label={single.title}
                    key={single.id}
                    className={
                      isActiveNestedParentTwo == single.title
                        ? "menu-active-link"
                        : "inactive-menu"
                    }
                  >
                    {single.menuList.map((menu, i) => (
                      <MenuItem
                        key={i}
                        onClick={() => navigate(menu.routePath)}
                        className={
                          isActiveLink(menu.routePath, pathname)
                            ? "menu-active-link"
                            : "inactive-menu"
                        }
                      >
                        {menu.name}
                      </MenuItem>
                    ))}
                  </SubMenu>
                ))}
              </SubMenu>
            ))}
          </SubMenu> */}
          {/* End  All Categories Menu */}

          <MenuItem
            onClick={() => navigate("/destinations")}
            className={pathname === "/destinations" ? "menu-active-link" : ""}
          >
            Pet clinics
          </MenuItem>
          {/* End  Venues Menu */}

          <MenuItem
            onClick={() =>
              navigate(
                "/vendors?vendor_name=&city_name=&region_name=&vendor_service=Bridal%20Wear&vendor_rate%5Bmin%5D=1000&vendor_rate%5Bmax%5D=90000&page=1&limit=9"
              )
            }
            className={
              pathname ===
              "/vendors?vendor_name=&city_name=&region_name=&vendor_service=Bridals%20Wear&vendor_rate%5Bmin%5D=1000&vendor_rate%5Bmax%5D=90000&page=1&limit=9"
                ? "menu-active-link"
                : ""
            }
          >
            Pet Services
          </MenuItem>
          {/* Vendors */}

          {/* <SubMenu
            label="Pages"
            className={
              pageItems.some(
                (item) =>
                  item.routePath?.split("/")[1] == pathname.split("/")[1],
              )
                ? "menu-active-link"
                : ""
            }
          >
            {pageItems.map((item, i) => (
              <MenuItem
                key={i}
                onClick={() => navigate(item.routePath)}
                className={
                  isActiveLink(item.routePath, pathname)
                    ? "menu-active-link"
                    : "inactive-menu"
                }
              >
                {item.name}
              </MenuItem>
            ))}
          </SubMenu> */}
          {/* End  All Pages Menu */}

          {isLoggedIn && userRole === "user" && (
            <SubMenu
              label="Dashboard"
              className={
                pathname.split("/")[1] == "dashboard" ||
                pathname.split("/")[1] == "vendor-dashboard"
                  ? "menu-active-link"
                  : ""
              }
            >
              {userDashboardItems.map((item, i) => (
                <MenuItem
                  key={i}
                  onClick={() => navigate(item.routePath)}
                  className={
                    isActiveLink(item.routePath, pathname)
                      ? "menu-active-link"
                      : "inactive-menu"
                  }
                >
                  {item.name}
                </MenuItem>
              ))}
            </SubMenu>
          )}

          {isLoggedIn && userRole === "vendor" && (
            <SubMenu
              label="Dashboard"
              className={
                pathname.split("/")[1] == "dashboard" ||
                pathname.split("/")[1] == "vendor-dashboard"
                  ? "menu-active-link"
                  : ""
              }
            >
              {adminDashboardItems.map((item, i) => (
                <MenuItem
                  key={i}
                  onClick={() => navigate(item.routePath)}
                  className={
                    isActiveLink(item.routePath, pathname)
                      ? "menu-active-link"
                      : "inactive-menu"
                  }
                >
                  {item.name}
                </MenuItem>
              ))}
            </SubMenu>
          )}

          {isLoggedIn && userRole === "admin" && (
            <SubMenu
              label="Dashboard"
              className={
                pathname.split("/")[1] == "dashboard" ||
                pathname.split("/")[1] == "vendor-dashboard"
                  ? "menu-active-link"
                  : ""
              }
            >
              {adminDashboardItems.map((item, i) => (
                <MenuItem
                  key={i}
                  onClick={() => navigate(item.routePath)}
                  className={
                    isActiveLink(item.routePath, pathname)
                      ? "menu-active-link"
                      : "inactive-menu"
                  }
                >
                  {item.name}
                </MenuItem>
              ))}
            </SubMenu>
          )}
          {/* End  All Dashboard Menu */}

          <MenuItem
            onClick={() => navigate("/contact")}
            className={pathname === "/contact" ? "menu-active-link" : ""}
          >
            Contact
          </MenuItem>
          {/* End Contact  Menu */}

          <MenuItem
            onClick={() => navigate("/blog")}
            className={pathname === "/blog" ? "menu-active-link" : ""}
          >
            Blogs
          </MenuItem>
          {/* End Blog Menu */}
        </Menu>
      </Sidebar>

      <div className="mobile-footer px-20 py-5 border-top-light"></div>

      <div className="pro-footer">
        <ContactInfo />
        <div className="mt-10">
          <h5 className="text-16 fw-500 mb-10">Follow us on social media</h5>
          <div className="d-flex x-gap-20 items-center">
            <Social />
          </div>
        </div>
        <div className="mt-20">
          <Link
            className=" button -dark-1 px-30 fw-400 text-14 bg-blue-1 h-50 text-white"
            to="/login"
          >
            Become An Expert
          </Link>
        </div>
      </div>
      {/* End pro-footer */}
    </>
  );
};

export default MobileMenu;
