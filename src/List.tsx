function App() {
  let items = [
    "Tierra",
    "Criatura",
    "Instantaneo",
    "Bola",
    "Base",
    "Aro",
    "Ala-Pivot",
    "Pivot",
  ];

  return (
    <div>
      <ul class="list-group">
        {items.map((item) => (
          <li class="list-group-item" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;