   import axios from "axios";
    async function handleSubmitService(userData,navigate){

  try{
const addUser = await axios.post("http://localhost:4002/user/register", userData)
const response = addUser.data;
console.log(response)
setTimeout(()=>{
  navigate("/")
},1000)
  }
  catch(error){
    console.log(error)
    alert("failed to signup")
  }

}
export default handleSubmitService