const ListData = () => {
  const Item = ["Apple", "Banana", "mango", "Grapes", "Orange"];
  const itemStyle = { display: "inline-block" };

  return (
    <div style={itemStyle}>
      <h1>Fruit List</h1>
      <ul>
        {Item.map((item, index) => (
          <li key={index}> {item}</li>
        ))}
      </ul>
    </div>
  );
};
export default ListData;
