import React, { useState } from 'react';
import { Link, useNavigate  } from 'react-router-dom';
import axios from 'axios';

const RegisterForm = () => {
    const [role, setRole] = useState(''); 
    const [checked, setChecked] = useState(false); 

    const [speciality, setSpeciality]= useState("");

    const [userName, setUserName] = useState(''); 
    const [email, setEmail] = useState(''); 
    const [password, setPassword] = useState(''); 
    const [confirmPassword, setConfirmPassword] = useState(''); 

     const navigate=useNavigate();
    
    


    const handleRoleChange = (event) => {
        setRole(event.target.value);
    };

    const handleCheckboxChange = () => {
        setChecked((prev) => !prev);
    };

    const handleSubmit =async (e) => {
        e.preventDefault();

        const payload={

            userName:userName,
            email:email,
            password:password,
            speciality:speciality,
            confirmPassword:confirmPassword,
            role: role.charAt(0).toUpperCase() + role.slice(1)
        };
        console.log("Sending payload:", payload);
        try{
            const res= await axios.post("/register", payload,{
                headers:{
                    "Content-Type":"application/json"
                }
           });

            if(res.status===200 || res.status===201){
                console.log("register successed!:", res.data);
                navigate("/login")
            }else {
                console.log("Unexpected status code:", res.status);
                console.log("Response data:", res.data);
            }
        }catch(err){
            console.log("Failed to register", err);
        }
        
    };

    return (
        <section className="page-wrapper single">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-xl-6">
                        <div className="login-form">
                            <div className="form-header">
                                <h2 className="font-weight-bold mb-3">Sign Up</h2>
                                <div className="info">
                                    <span>Already have an account? </span>
                                    <Link to="/login" className="text-decoration-underline">
                                        Sign In
                                    </Link>
                                </div>
                            </div>

                            <form className="login login-register-form" onSubmit={handleSubmit}>
                                {/* Username field */}
                                <div className="form-row">
                                    <label>
                                        Username &nbsp;<span className="required">*</span>
                                    </label>
                                    <input type="text" value={userName} onChange={(e)=>{setUserName(e.target.value)}} className="form-control" placeholder="Username" required />
                                </div>

                               
                                <div className="form-row">
                                    <label>
                                        Email address&nbsp;<span className="required">*</span>
                                    </label>
                                    <input type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} className="form-control" placeholder="Email" required />
                                </div>

                                
                                <div className="form-row">
                                    <label>
                                        Password&nbsp;<span className="required">*</span>
                                    </label>
                                    <input className="form-control" value={password} onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder="Password" required />
                                </div>
                                <div className="form-row">
                                    <label>
                                        Re-Enter Password &nbsp;<span className="required">*</span>
                                    </label>
                                    <input className="form-control" value={confirmPassword} onChange={(e)=>{setConfirmPassword(e.target.value)}} type="password" placeholder="Re-Enter Password" required />
                                </div>

                                {/* Role selection */}
                                <div className="form-row">
                                    <label>
                                        Register as &nbsp;<span className="required">*</span>
                                    </label>
                                    <select
                                        className="form-control"
                                        value={role}
                                        onChange={handleRoleChange}
                                        required
                                    >
                                        <option value="">Select Role</option>
                                        <option value="participant">Participant</option>
                                        <option value="trainer">Trainer</option>
                                    </select>
                                </div>

                                {role === 'trainer' && (
                                    <div className="form-row">
                                        <label>
                                            Speciality &nbsp;<span className="required">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Your Speciality"
                                            value={speciality}
                                            onChange={(e) => setSpeciality(e.target.value)}
                                            required
                                        />
                                    </div>
                                )}

                               
                                <div className="form-row py-2">
                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={handleCheckboxChange}
                                    />{' '}
                                    <span>Accept the Terms and Privacy Policy</span>
                                </div>

                                
                                <div className="form-row">
                                    <button type="submit">Register</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RegisterForm;
