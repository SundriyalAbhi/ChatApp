import { AuthContext } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation';
import React, { useContext, useEffect, useState } from 'react'
import { Bounce, toast } from 'react-toastify';
import '@/app/style.css';


export const MyProfile = () => {
    const{AuthData,getprofile,deleteaccount,dispatch,profileupdate,Authdispatch} = useContext(AuthContext)
    const [userProfile, setUserProfile] = useState({});
    const [ProfileModal, setProfileModal] = useState(false);
    const [Updatedprofile,Updateprofile] = useState({})
    const router = useRouter()
    const UserData = AuthData
    async function getUserprofile(authData) {
        try {
        const data = await getprofile(authData)
        setUserProfile({ ...data.myprofile })
        } catch (error) {
        console.log(error);
        }
        
    }


    async function handelupdateprofile(authdata,data) {
      try {
        const status =  await profileupdate(authdata,{
          username:data.username||userProfile.username,
          email:data.email||userProfile.email,
          ProfilePicture:data.ProfilePicture||userProfile.ProfilePicture
        })
        
         if(status==200){
          console.log("kk");
          
          await getUserprofile(authdata)

          dispatch({
            type: "UPDATE_PROFILE",
            payload: data.ProfilePicture
          })
         }
        
      } catch (error) {
        console.log(error);
      }
    }

    async function handeldelete(authdata) {
      try {
        const status = await deleteaccount(authdata)
        if(status==200){
          dispatch({
            type:"SIGN_OUT"
          })
          toast.info("logout successful",{
            position: 'top-center',
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
            transition: Bounce,
          })
          router.push("/pages/Auth")
        }
      } catch (error) {
        console.log(error);
      }
    }

    useEffect(()=>{
         getUserprofile(UserData)
    },[])
  return (
    <div className="flex justify-center bg-slate-700"
    style={{height:"100vh"}}
    >
      
      <div className='bg-gray-800 mt-8 rounded-lg flex flex-col items-center'
    style={{width:"600px",height:"55vh"}}>
      <img
              src={userProfile.ProfilePicture
                || "https://via.placeholder.com/30"}
              alt="Profile"
              className="rounded-xl mt-2"
              style={{ marginRight: "1rem",cursor:"pointer",width:"200px",height:"200px" }}
              onClick={()=>{
                router.push("/pages/Profile")
              }}
            />
             <h1 className='text-white font-medium text-xl mt-2'>{`UserName: ${userProfile.username}`}</h1>

             <h1 className='text-white font-medium text-xl mt-2'>{`UserEmail: ${userProfile.email}`}</h1>


             <button className="bg-gray-500  text-white px-4 py-2 rounded hover:bg-gray-700 mt-3"
        onClick={()=>{
          Authdispatch({
            type:"SIGN_OUT"
          })
          router.push("/")
        }}
        >Log Out</button>

<div className='flex mt-3'><button className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700' onClick={()=>{
  setProfileModal(true)
}}>Update Profile</button>
<button className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 ms-2' onClick={()=>{
  handeldelete(UserData)
}}>Delete Profile</button></div>


    </div>

      



  {ProfileModal && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-5 rounded-lg shadow-lg w-full max-w-lg">
              <div className="flex justify-between items-center border-b pb-2 mb-4">
                  <h2 className="text-xl font-semibold">Update Profile</h2>
                  <button className="text-gray-500 hover:text-gray-800" onClick={() => setProfileModal(false)}>&times;</button>
              </div>
              <div className="space-y-4">
                  <input type="text" placeholder="Username" className="w-full px-4 py-2 border rounded" onChange={(e) => Updateprofile(prev => ({ ...prev, username: e.target.value }))} />
                  <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded" onChange={(e) => Updateprofile(prev => ({ ...prev, email: e.target.value }))} />
                  <input type="file" className="w-full px-4 py-2 border rounded" onChange={(e) => {
                      const reader = new FileReader();
                      reader.readAsDataURL(e.target.files[0]);
                      reader.onload = (e) => Updateprofile(prev => ({ ...prev, ProfilePicture: e.target.result }));
                  }} />
                  {Updatedprofile.ProfilePicture && <img src={Updatedprofile.ProfilePicture} alt="Preview" className="w-32 h-32 mx-auto rounded-full" />}
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                  <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600" onClick={() => setProfileModal(false)}>Close</button>
                  <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={() => { handelupdateprofile(AuthData, Updatedprofile); setProfileModal(false); }}>Update Profile</button>
              </div>
          </div>
      </div>
  )}
</div>
  )}

