import plates from "../data/plates.json";
import Plate from "./Plate";

export default function FoodList() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {plates.map((plate) => (
        <Plate
          key={plate.image}
          title={plate.title}
          description={plate.description}
          category={plate.category}
          image={plate.image}
        />
      ))}
    </div>
  );
}