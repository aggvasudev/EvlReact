import Logo from "../components/Logo";
import users from "../utils/users";

function UserGrid() {

    return (
        <div className="">
<Logo />
            <h1 className="pt-4 text-center  text-fuchsia-600 text-2xl pb-8">ELECTORAL ROLL OF JAMMU AND KASHMIR FOR LEGISLATIVE ASSEMBLY/ PARLIAMENT(LOK SABHA)
                YEAR 1957/71
            </h1>
            <form action="" className="grid grid-cols-2 gap-4">
                {/* <div className=""> */}
                <label htmlFor="">WARD NO/PATWAR HALQA</label>
                    <input type="text" className=" border-gray-600 border-4" />
                <label htmlFor="">VILLAGE/MOHALLA</label>
                    <input type="text" className=" border-gray-600 border-4" />
                <label htmlFor="">ASSEMBLY CONSTITUENCY</label>
                    <input type="text" className=" border-gray-600 border-4" />
                {/* </div> */}
                {/* <div> */}
                <label htmlFor="">DISTRICT</label>
                    <input type="text" className=" border-gray-600 border-4" />
                <label htmlFor="">TEHSIL</label>
                    <input type="text" className=" border-gray-600 border-4" />
                {/* </div> */}
            </form>
            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-900 uppercase bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                S.NO
                            </th>
                            <th scope="col" className="px-6 py-3">
                                HOUSE NO.
                            </th>
                            <th scope="col" className="px-6 py-3">
                                NAME OF ELECTOR
                            </th>
                            <th scope="col" className="px-6 py-3">
                                RELATION
                            </th>
                            <th scope="col" className="px-6 py-3">
                                PARENTAGE/HUSBAND NAME/ MOTHERS NAME
                            </th>
                            <th scope="col" className="px-6 py-3">
                                GENDER
                            </th>
                            <th scope="col" className="px-6 py-3">
                                AGE
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map((user, index) => {
                            const { sno, houseNo, nameOfElector, 
                                relation, parentage, gender, age } = user;

                                return (
                                    <tr className="bg-white dark:bg-gray-800 hover:bg-gray-700" key={index}>
                                        <td scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                            {sno}
                                        </td>
                                        <td className="px-6 py-4">
                                            {houseNo}
                                        </td>
                                        <td className="px-6 py-4">
                                            {nameOfElector}
                                        </td>
                                        <td className="px-6 py-4">
                                            {relation}
                                        </td>
                                        <td className="px-6 py-4">
                                            {parentage}
                                        </td>
                                        <td className="px-6 py-4">
                                            {gender}
                                        </td>
                                        <td className="px-6 py-4">
                                            {age}
                                        </td>
                                    </tr>
                                )})
                        }
                    </tbody>
                </table>
            </div>

        </div>
    )
}
export default UserGrid