import { UserEntity } from "../components/users/entity";
import { UserIndexTable } from "../components/users/UserIndexTable";


const indexUser = async()=> {
    const result = await fetch(
        "https://68ce1f226dc3f350777e2ba7.mockapi.io/api/v1/users"
    );
    if (result.ok){
        const data: UserEntity[] = await result.json();
        return data;
    
    } else {
        throw new Error("Gagal mengambil Data")
    };
};



const UserIndexPage = async() => {
    const data = await indexUser();
    
    return (
        <div>
        User Index
        <UserIndexTable users={data}></UserIndexTable>
        </div>
    );
};
export default UserIndexPage;