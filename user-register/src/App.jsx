import { useState } from "react";
import "./App.css";
import ChildCard from "./components/ChildCard";

function App() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [fee, setFee] = useState("");

  const [childrenCount, setChildrenCount] = useState("");
  const [children, setChildren] = useState([]);

  const [submittedData, setSubmittedData] = useState(null);

  const handleChildrenChange = (value) => {
    setChildrenCount(value);

    const count = Number(value);

    if (count > 0) {
      const newChildren = Array.from(
        { length: count },
        () => ({
          name: "",
          dob: "",
        })
      );

      setChildren(newChildren);
    } else {
      setChildren([]);
    }
  };

  const handleChildChange = (
    index,
    field,
    value
  ) => {
    const updatedChildren = [...children];

    updatedChildren[index][field] = value;

    setChildren(updatedChildren);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(childrenCount) <= 0) {
      alert(
        "At least one child is required!"
      );
      return;
    }

    setSubmittedData({
      name,
      dob,
      address,
      fee,
      children,
    });
  };

  return (
    <div className="container">
      <h1>User Registration</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          required
        />

        <input
          type="date"
          value={dob}
          onChange={(e) =>
            setDob(e.target.value)
          }
          required
        />

        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Fee"
          value={fee}
          onChange={(e) =>
            setFee(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Number of Children"
          value={childrenCount}
          onChange={(e) =>
            handleChildrenChange(
              e.target.value
            )
          }
        />

        {childrenCount === "0" && (
          <p className="error">
            At least one child is required.
          </p>
        )}

        {children.map((child, index) => (
          <ChildCard
            key={index}
            index={index}
            child={child}
            handleChildChange={
              handleChildChange
            }
          />
        ))}

        <button type="submit">
          Submit
        </button>
      </form>

      {submittedData && (
        <div className="display">
          <h2>User Information</h2>

          <p>
            <strong>Name:</strong>{" "}
            {submittedData.name}
          </p>

          <p>
            <strong>DOB:</strong>{" "}
            {submittedData.dob}
          </p>

          <p>
            <strong>Address:</strong>{" "}
            {submittedData.address}
          </p>

          <p>
            <strong>Fee:</strong>{" "}
            {submittedData.fee}
          </p>

          <h3>
            Children (
            {submittedData.children.length})
          </h3>

          {submittedData.children.map(
            (child, index) => (
              <div
                key={index}
                className="display-child"
              >
                <p>
                  Child {index + 1}
                </p>

                <p>
                  Name: {child.name}
                </p>

                <p>
                  DOB: {child.dob}
                </p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default App;