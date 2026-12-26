import React, { useEffect, useState } from "react";
import MenuListInfo from "./MenuListInfo";

const BrowseMenu = () => {
  const [showMenu, setShowMenu] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0); 
  const [data, setData] = useState([]); 
  const [showBox,setShowBox] = useState([]);
  useEffect(() => {
    menuList();
    finalData();
  }, []);

  const menuList = async () => {
    const listMenuData = await fetch("https://dummyjson.com/recipes/tags");
    const finalListMenuData = await listMenuData.json();
    setShowMenu(finalListMenuData); 
  };

  const finalData = async () => {
    try {
      const response = await fetch("https://dummyjson.com/recipes");
      if (!response.ok) {
        throw new Error("Failed to fetch recipes");
      }
      const data = await response.json();
      setData(data.recipes);

      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.log(error);
    }
  };

  const activeTag = showMenu[activeIndex];

  const filteredItems = activeTag
    ? data.filter((recipe) => recipe.tags.includes(activeTag))
    : [];
   // setShowBox(filteredItems);

 
 
 

  return (
    <div className="conatiner-fluid">
      <div className="container ">
        <div className="row">
          <div className="col-sm-12">
            <div className="bodycontent">
              <div>
                <ul className="menulistname">
                  {showMenu.map((item, index) => (
                    <li
                      key={index}
                      className={activeIndex === index ? "active" : ""}
                      onClick={() => setActiveIndex(index)}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                {/* {isLoading ? (
                  <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center">
                    <img
                      src="https://cdn.dribbble.com/userupload/41870803/file/original-97410e04c492679fff3e75505987f89a.gif"
                      alt="Loading recipes..."
                    />
                    <h5>Loading recipes...</h5>
                  </div>
                ) : data.length > 0 ? (
                  <div className="mt-3">
                   
                  </div>
                ) : (
                  <div className="d-flex justify-content-center ">
                    <h1>Data is not avaiable</h1>
                  </div>
                )} */}
                <MenuListInfo filteredItems={filteredItems}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseMenu;
