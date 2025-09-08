import './App.css'
import Header from './assets/components/Header/Header'
import Blogs from './assets/components/Blogs/Blogs'
import Bookmarks from './assets/components/Bookmarks/Bookmarks'
import { useState } from 'react';
function App() {
 
  const [bookmarks,setBookmarks] = useState([]);
  


   const handleAddToBookmark = blog => {
    const newBookmarks = [...bookmarks, blog];
    setBookmarks(newBookmarks);
    
  }

  const handleMarkAsread = (time) => {
    console.log('marking as read',time);
  }



  return (
    <>
      
      <Header></Header>
      <div className='md:flex max-w-7xl mx-auto gap-6 '>
        <Blogs handleAddToBookmark={handleAddToBookmark} handleMarkAsread={handleMarkAsread}></Blogs>
        <Bookmarks bookmarks={bookmarks}></Bookmarks>
      </div>

      
    </>
  )
}

export default App
