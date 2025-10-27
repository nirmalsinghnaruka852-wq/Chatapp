import jwt from 'jsonwebtoken';



export const  genratethetoken =(userId,res)=>{
     const token =jwt.sign({userId},process.env.JWT_SECRET_KEY,{
        expiresIn: '7d',
    })

    return res.cookie('token',token ,{
        maxAge:1000*3600*24*7,
        httpOnly:true,
        secure: process.env.WORK== 'devlopment',
        sameSite:"strict",
        
    })
}
export const destroytoken = (res)=>{
   return  res.cookie('token',"",{
        maxAge:0,
       
        
    })

}


