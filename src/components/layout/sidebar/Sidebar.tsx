import './Sidebar.css'
import Profile from '../../../assets/img/profile.png'

function Sidebar() {
  return (
    <> 
      <input type="checkbox" id='sidebar-toggle' className='d-none' />
      <div id='sidebar' className='bg-dark shadow-lg'>
          <div className='text-end d-lg-none'>
            <label htmlFor="sidebar-toggle" className='cursor-pointer'>
                <i className="fa-solid fa-times"></i>
            </label>
          </div>
          <h4 className='text-center'>Asia Admin</h4>
          <div className='text-center'>
            <img src={Profile} alt="Profile" width={80} height={80} className='rounded-circle' />
            <h5 className='mt-2 mb-0'>Asia R.</h5>
            <small className='text-light'>Admin</small>
          </div>
          <nav className='mt-3 navbar' data-bs-theme="dark">
            <ul className='navbar-nav w-100'>
              <li className='nav-item'><a href="" className='nav-link'><i className="fa-solid fa-gauge me-2"></i> Dashboard</a></li>
              <li className='nav-item'><a href="" className='nav-link'><i className="fa-regular fa-file-lines me-2"></i> Posts</a></li>
              <li className='nav-item'><a href="" className='nav-link'><i className="fa-solid fa-circle-plus me-2"></i> Add New</a></li>
            </ul>
          </nav>
      </div>  
    </>
  )
}

export default Sidebar