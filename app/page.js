import FoodList from "../components/FoodList";

export default function Home() {
  return (
    <main className="min-h-screen bg-orange-50 px-5 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-center text-4xl font-bold text-stone-900">
          Food Delivery Menu
        </h1>
        <FoodList />
      </div>
    </main>
  );
}