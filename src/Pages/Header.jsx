import { Link, Outlet } from "react-router-dom";


function Header() {
  return (
    <>
     <header className="bg-white shadow-md">
      <nav className='flex items-center justify-between px-8 py-4 max-w-7xl mx-auto'>
        <Link to={"/users"} className='text-slate-900'>Users</Link>
        <Link to={"/addusers"} className='ml-9'>AddUsers</Link>
      </nav>
      
    </header>
    <Outlet/>
    </>
    

    

  )
}

export default Header






















//flex items-center justify-between px-8 py-4 max-w-7xl mx-auto
