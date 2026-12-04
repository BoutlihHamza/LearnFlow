import React, {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';



import { useAuth } from '../../Auth/AuthContext';

const LoginForm = () => {
    axios.defaults.withCredentials = true;

    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const navigate= useNavigate();

    const {login}=useAuth();

    const handleLogin=async(e)=>{
        e.preventDefault();

        const payload={
            email:email,
            password:password
        };

        try{
            const res= await axios.post("/login", payload,{
                headers:{
                    "Content-Type":"application/json"
                },
                withCredentials: true, 
            });

             if(res.status===200){
                               
                const response= await axios.get("/my-info",{withCredentials:true});
                if(response.status===200){
                    login(response.data);
                    alert("you are login successfuly!", response.data.name);
                    navigate("/");
                }

                
                
            }
        }catch(err){
            console.log("error to login: ", err);

        }
    }

    return (
        <section className="`page-wrapper single` ">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-xl-6">
                        <div className="login-form">
                            <div className="form-header">
                                <h2 className="font-weight-bold mb-3">Login</h2>

                                <div className="info">
                                    <span>Don't have an account yet?  </span>
                                    <Link to="/register" className="text-decoration-underline">Sign Up for Free</Link>
                                </div>
                            </div>

                            <form className="login login-register-form" onSubmit={handleLogin}>
                                <div className="form-row">
                                    <label>Username or email address&nbsp;<span className="required">*</span></label>

                                    <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} className="form-control" placeholder="Username or Email"/>
                                </div>

                                <div className="form-row">
                                    <label>Password&nbsp;<span className="required">*</span></label>

                                    <input className="form-control" value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="Password"/>
                                </div>
                            
                                <div className="d-flex align-items-center justify-content-between py-2">
                                    <div className="form-row">
                                        <input type="checkbox" /> <span>Remember me</span>
                                    </div>

                                    <p className="lost_password">
                                        <Link to="#">Forgot password?</Link>
                                    </p>
                                </div>

                                <div className="form-row">
                                    <button type="submit" >Log in</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default LoginForm;
