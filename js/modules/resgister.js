import {SUPABASE_URL, API_KEY} from './config.js'
//login de usuario 
export async function register (email,nome,password){
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "apikey":API_KEY,
            "Authorization":`Bearer ${API_KEY}`
        },
        body:JSON.stringify({
            email,
            password,
            nome
        })
    })
    const data = await res.json()
    if (res.ok) {
        console.log(`Token: ${data.acess_token}`)
        localStorage.setItem("sb_token", data.acess_token)
        return true
    } else {
        throw new Error(data.error.message || "Erro ao registrar")
    }
    
}