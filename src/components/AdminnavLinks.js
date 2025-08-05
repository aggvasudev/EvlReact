import { NavLink } from "react-router-dom";
import Adminlinks from '../utils/adminlinks.js';

    function AdminnavLinks() {
        
        return (
            <div>
                {
                    Adminlinks.map(Adminlinks => {
                        const { id, text, path, icon } = Adminlinks;
                        return (
                            <NavLink to={path} key={id}
                                className={({ isActive }) => isActive ? `middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize my-2` : `middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize my-2`}
                            > <span>{icon}</span>&nbsp;{text}</NavLink>
                        )
                    })
                }
            </div>
        )
    }
export default AdminnavLinks