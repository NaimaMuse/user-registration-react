import "./ChildCard.css";

function ChildCard({ index, child, handleChildChange }) {
  return (
    <div className="child-card">
      <h3>Child {index + 1}</h3>

      <input
        type="text"
        placeholder="Child Name"
        value={child.name}
        onChange={(e) =>
          handleChildChange(index, "name", e.target.value)
        }
      />

      <input
        type="date"
        value={child.dob}
        onChange={(e) =>
          handleChildChange(index, "dob", e.target.value)
        }
      />
    </div>
  );
}

export default ChildCard;