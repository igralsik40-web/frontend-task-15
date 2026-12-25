import Header from '../Header'
import {Route, Routes} from 'react-router-dom'
import About from '../../pages/About'
import Contacts from '../../pages/Contacts'
import News from '../../pages/News'
import Home from '../../pages/Home'
const layout = () => {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contacts' element={<Contacts/>}/>
        <Route path='/news' element={<News/>}/>
      </Routes>
    </div>
  )
}

export default layout
