import { UserEntity } from "@/app/components/users/entity";

const fetchUserDetail = async (id: string) => {
    const result = await fetch (
        `https://68ce1f226dc3f350777e2ba7.mockapi.io/api/v1/users/${id}` //string template
    )
    if (result.ok){
        const data: UserEntity = await result.json()
        return data;

    }else {
        throw new Error ("KAMU GAGAL MENGAMBIL DATA HAHAHAHA")

    }
}




const UserShowPage = async({params}: {params: Promise<{id: string}>}) => {
    const pageParams = await params;


    const user = await fetchUserDetail(pageParams.id)


    return <div>show {user.name}</div>
}

export default UserShowPage