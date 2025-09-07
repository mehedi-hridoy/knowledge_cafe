import './App.css'
import Header from './assets/components/Header/Header'
import Blogs from './assets/components/Blogs/Blogs'
import Bookmarks from './assets/components/Bookmarks/Bookmarks'
function App() {
 

  return (
    <>
      
      <Header></Header>
      <div className='md:flex'>
        <Blogs></Blogs>
        <Bookmarks></Bookmarks>
      </div>

      
    </>
  )
}

export default App
