import api from "@/api/httpCommon";

export async function postLogin(login: string, password: string){
    return await api.post("login",{
        username: login,
        password: password,
        grant_type: "password",
    })
} 