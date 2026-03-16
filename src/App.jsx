import './App.css'
import CardList from './components/CardList'
import Cards from './components/cards'
import { PostProvider } from './context/PostContext'

function App() {
 

  return (
   
     <PostProvider>
      <div style={{
        padding:"40px",
        background:"#f2f6ff", 
        minHeight:"100vh"
      }}>
      <CardList/>
      </div>
     </PostProvider>
  )
}

export default App
