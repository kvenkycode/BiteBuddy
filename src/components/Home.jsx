import React, { useEffect, useState } from "react";
import FoodHeader from "./FoodHeader";
import Dishcard from "./Dishcard";
import CompactFooter from "./CompactFooter";

const Home = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFilter, setIsFilter] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const searchedRecipes = data.filter((item) =>
    item.name.toLowerCase().includes(searchFilter.toLowerCase()),
  );

  const displayedRecipes = isFilter
    ? searchedRecipes.filter((item) => item.cookTimeMinutes > 10)
    : searchedRecipes;

  useEffect(() => {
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
      } finally {
        setIsLoading(false);
      }
    };
    finalData();
  }, []);

  return (
    <div>
      <div className="conatiner-fluid">
        <FoodHeader setSearchFilter={setSearchFilter} />

        <div className="container ">
          {isLoading ? (
            <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center">
              <img
                src="https://cdn.dribbble.com/userupload/41870803/file/original-97410e04c492679fff3e75505987f89a.gif"
                alt="Loading recipes..."
              />
              <h5>Loading recipes...</h5>
            </div>
          ) : data.length > 0 ? (
            <div className="mt-5">
              <button
                className="btn btn-primary mt-5"
                onClick={() => setIsFilter((previous) => !previous)}
              >
                {isFilter ? "Show all" : "Filter"}
              </button>
              <Dishcard recipes={displayedRecipes} />
            </div>
          ) : (
            <div className="d-flex justify-content-center ">
              <h1>Data is not avaiable</h1>
            </div>
          )}
        </div>

        <CompactFooter />
      </div>
    </div>
  );
};

export default Home;
