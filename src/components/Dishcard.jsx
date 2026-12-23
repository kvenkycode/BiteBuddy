import React from "react";

const Dishcard = ({ recipes }) => {
  return (
    
    <div className="row mt-5 mb-4">
        <div className="mt-0"></div>
      {recipes.map((item) => (
        <div key={item.id} className="col-sm-3 ">
          <div className="card shadow-sm border-0 rounded-3 overflow-hidden mb-3">
            <div className="position-relative ">
              <img
                src={item.image}
                className="card-img-top object-fit-cover"
                alt={item.name}
                style={{ height: "220px" }}
              />
              <span className="position-absolute top-0 start-0 m-3 badge bg-danger text-uppercase fw-bold px-2 py-1.5 rounded-2">
                {item.rating}
              </span>
              <span
                className="position-absolute top-0 end-0 m-3 badge bg-white text-success shadow-sm rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: "32px", height: "32px" }}
              >
                <i
                  className="bi bi-circle-fill"
                  style={{ fontSize: "10px" }}
                >{item.servings}</i>
              </span>
            </div>

            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <h5 className="card-title fw-bold text-dark mb-0">
                  {item.name}
                </h5>
                <span className="text-warning small fw-semibold">
                  <i className="bi bi-star-fill me-1"></i> {item.cookTimeMinutes} <span className="small text-muted">Min</span>
                </span>
              </div>

              <p className="card-text text-muted small mb-1" style={{"height":"48px","overflowY": "hidden","textOverflow": "clip"}}>
                {item.instructions[0]}
              </p>
              <p className="m-0 card-text text-muted small"><b>Ingredients</b></p>
              <p className="card-text text-muted small p-scroll">
                {item.ingredients}
              </p>

              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <span
                    className="text-muted text-decoration-line-through small block-span"
                    style={{ fontSize: "0.8rem" }}
                  >
                    ₹450
                  </span>
                  <span className="fs-4 fw-extrabold text-success d-block lh-1">
                    ₹{item.caloriesPerServing}
                  </span>
                </div>
                <button className="btn btn-dark btn-sm px-4 py-2 rounded-pill fw-semibold shadow-sm hover-up">
                  Add <i className="bi bi-plus-lg ms-1"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
        <div className="mb-5"></div>
    </div>
  );
};

export default Dishcard;
