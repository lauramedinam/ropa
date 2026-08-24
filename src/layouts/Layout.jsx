
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Layout() {
  return (
    <>
      <h1>MI TIENDA DE ROPA </h1>

      <Navbar />

      <hr />

      <Outlet />

     
    </>
  );
}
export default Layout;
