import { UserEntity } from "../components/users/entity";
import { UserIndexTable } from "../components/users/UserIndexTable";




const indexUser = async(page: string , limit : string)=> {
    const result = await fetch(
        `https://68ce1f226dc3f350777e2ba7.mockapi.io/api/v1/users?page=${page}&limit=${limit}`
    );
    if (result.ok){
        const data: UserEntity[] = await result.json();
        return data;
    
    } else {
        throw new Error("Gagal mengambil Data")
    };
};



const UserIndexPage = async({searchParams}:{searchParams: Promise<{page?: string; limit?: string}>}) => {

    const pageSearchParams = await searchParams// NULL AWARE OPERATOR ??

    const data = await indexUser(pageSearchParams.page ?? "1", pageSearchParams.limit ?? "10");
    
    return (
        <div>
        User Index
        <UserIndexTable users={data}></UserIndexTable>
        </div>
    );
};
export default UserIndexPage;