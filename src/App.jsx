import CardList from "./components/CardList";
import { PostProvider } from "./context/PostContext";

function App() {
  return (
    <PostProvider>
      <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-8 lg:px-12">
        <CardList />
      </main>
    </PostProvider>
  );
}

export default App;
