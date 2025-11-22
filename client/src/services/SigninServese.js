import axios from "axios";

 async function signinServes(loginData,navigate) {
  try{
const signin = await axios.post("http://localhost:4002/user/login",loginData)
const response = signin.data;
console.log(response)
setTimeout(() => {
  navigate("/Home")
}, 1000);
  }catch(error){
console.log(error)
alert("failed to signin")
  }
}
export default signinServes;