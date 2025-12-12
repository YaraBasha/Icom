"use client";
import { useState, useEffect } from "react";

// for typescript will start with type rather than const


// "id": 1,
//     "name": "Leanne Graham",
//         "username": "Bret",
//             "email": "Sincere@april.biz",
//                 "address": {
//     "street": "Kulas Light",
//         "suite": "Apt. 556",
//             "city": "Gwenborough",
//                 "zipcode": "92998-3874",
//                     "geo": {
//         "lat": "-37.3159",
//             "lng": "81.1496"
//     }
// },
// "phone": "1-770-736-8031 x56442",
//     "website": "hildegard.org",
//         "company": {
//     "name": "Romaguera-Crona",
//         "catchPhrase": "Multi-layered client-server neural-net",
//             "bs": "harness real-time e-markets"
// }


type UserType = {
    id: number;
    name: string;
    email: string;
    company: {name: string};
};

export default function UserList(){
    const [users ,setUsers] = useState<UserType[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchValue, setSearchValue] = useState("");

    useEffect(() => {
        async function getUsers() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                const data = await response.json(); //***** */
                setUsers(data);
            } catch (error) {
                console.log("Error fetching users:", error);
            }finally{
                setLoading(false);
            }
        }
getUsers();
    }, []);

const filtered = users.filter((user) =>
user.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())
);

return(

    <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">Users List</h1>

        {/* search bar */}

        <input 
        type="text"
        placeholder="search"
        className="w-full border p-2 rounded mb-4"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        />

        {loading && <p>Loading users...</p>} 

        <div className="grid gap-4">
            {filtered.map((user) => (
                <div key={user.id} className="p-4 border rounded shadow bg-white">
                    <h2 className="font-semibold">{user.name}</h2>
                    <p>{user.email}</p>
                    <p className="text-sm text-gray-500">Company: {user.company.name}</p>
                </div>
            ))}

        </div>
    </div>
);



}