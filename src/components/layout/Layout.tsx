import Navbar from './Navbar'
import Sidebar from './sidebar/Sidebar'
import '../../assets/css/custom.css'

function Layout() {
  return (
    <>
        <Sidebar />
        <div className='main'>
            <Navbar />  
            <div className='container-fluid py-4'>
                <h4>Dashboard</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam soluta odit expedita quod illo laborum! Eveniet eos nesciunt illo ea amet a numquam! Voluptate ut illum modi officiis distinctio. Temporibus!</p>
            </div>          
        </div>
    </>
  )
}

export default Layout