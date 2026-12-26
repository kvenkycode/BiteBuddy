import React, { useState } from "react";
import "./MenuListInfostyle.css";

const MenuListInfo = ({ filteredItems }) => {
  const [expandedIngredients, setExpandedIngredients] = useState({});
  const [activeTabs, setActiveTabs] = useState({});

  return (
    <div className="mt-4">
      <div className="tiles-grid">
        {filteredItems.map((item) => {
          const activeTab = activeTabs[item.id] || "ingredients";
          const ingredientsExpanded = Boolean(expandedIngredients[item.id]);

          return (
            <article className="dish-tile" key={item.id}>
              <div className="dish-media">
                <img src={item.image} alt={item.name} />
                <div className="dish-scrim"></div>

                <div className="dish-media-top">
                  <span className="dish-rating">
                    &#9733; {item.rating} <span>({item.reviewCount})</span>
                  </span>
                  <span className="dish-diff">{item.difficulty}</span>
                </div>

                <div className="dish-media-bottom">
                  <span className="dish-meal">{item.mealType[0]}</span>
                  <h3 className="dish-title">{item.name}</h3>
                </div>
              </div>

              <div className="dish-body">
                <div className="dish-meta">
                  <span>{item.cookTimeMinutes}min</span>
                  <span>&middot;</span>
                  <span> {item.caloriesPerServing}</span>
                  <span>&middot;</span>
                  <span>{item.servings} servings</span>
                  <span>&middot;</span>
                  <span>{item.tags.join(", ")}</span>
                </div>

                <div className="dish-tabs">
                  <button
                    type="button"
                    className={activeTab === "ingredients" ? "is-active" : ""}
                    onClick={() =>
                      setActiveTabs((previous) => ({
                        ...previous,
                        [item.id]: "ingredients",
                      }))
                    }
                  >
                    Ingredients ({item.ingredients.length})
                  </button>
                  <button
                    type="button"
                    className={activeTab === "steps" ? "is-active" : ""}
                    onClick={() =>
                      setActiveTabs((previous) => ({
                        ...previous,
                        [item.id]: "steps",
                      }))
                    }
                  >
                    Steps ({item.instructions.length})
                  </button>
                </div>
                {activeTab === "ingredients" ? (
                  <div className="dish-chips">
                    {item.ingredients
                      .slice(
                        0,
                        ingredientsExpanded ? item.ingredients.length : 5
                      )
                      .map((ingredient, index) => (
                        <span
                          className="dish-chip"
                          key={`${item.id}-${index}`}
                        >
                          {ingredient}
                        </span>
                      ))}
                    {item.ingredients.length > 5 && (
                      <button
                        type="button"
                        className="dish-chip dish-chip-more"
                        onClick={() =>
                          setExpandedIngredients((previous) => ({
                            ...previous,
                            [item.id]: !previous[item.id],
                          }))
                        }
                      >
                        {ingredientsExpanded
                          ? "Less"
                          : `+${item.ingredients.length - 5} more`}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="dish-meta">
                    {item.instructions.map((instruction, index) => (
                      <span key={`${item.id}-step-${index}`}>
                        {instruction}
                      </span>
                    ))}
                  </div>
                )}

                <div className="dish-footer">
                  <button type="button" className="dish-btn-ghost">
                    Full Recipe
                  </button>
                  <button type="button" className="dish-btn-primary">
                    Start Cooking
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default MenuListInfo;
