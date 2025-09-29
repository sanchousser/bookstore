import { NavLink, Outlet } from "react-router-dom"
import css from './Navigation.module.css'

const Navigation = () => {
    return (<>
        <nav>
            <ul className={css.nav__list}>
                <li><NavLink to='/'>Home</NavLink></li>
                <li><NavLink to='authors'>Authors</NavLink></li>
                <li><NavLink to='books'>Books</NavLink></li>
                <li><NavLink to='table'>Table</NavLink></li>
            </ul>

        </nav>

        <Outlet></Outlet>
    </>)
}

export default Navigation;