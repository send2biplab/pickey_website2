// import React from 'react';

// import { useFormik } from "formik";

// import { Link } from 'react-router-dom';

// import sign_up_classes from "./SignUp.module.scss";

// import swal from 'sweetalert';

// const initialValues = {

//     firstName: "",

//     lastName: "",

//     email: "",

//     phone: "",

//     password: "",

//     re_enter_password: "",

// }

// const onSubmit =(values, {  resetForm }) => {
//     console.log ("from data", values)
//     fetch("192.168.29.175:8000/users/create",
//     {
//         method:"POST",
//         body:JSON.stringify(values),
//         headers: {
//             "Content-Type":"application.json"
//         }
//     }
//     );
//     swal({
//         text: " Sign up successfuly ",
//         icon: "success",
//       });
//     resetForm();
// }

// const validate = values => {

//     let errors  = {  }

//     if (!values.firstName) {
        
//         errors.firstName = " please enter Fist name ";

//     } 

//     if (!values.lastName) {
        
//         errors.lastName = " please enter last name ";

//     } 

//     if (!values.email) {
        
//         errors.email = " please enter email ";

//     }

//     if (!values.phone) {
        
//         errors.phone = " please enter mobile no ";

//     }

//     if (!values.password) {
        
//         errors.password = " please enter password ";

//     }

//     if (!values.re_enter_password) {
        
//         errors.re_enter_password = " please re enter password ";

//     }

//     return errors;

// }

// export default function SignUp() {

//     const formik = useFormik ({

//         initialValues , 

//         onSubmit ,

//         validate 

//     })

//     console.log("from values", formik.values)

//     return (

//         <>

//             <section className={sign_up_classes.sign_up_container}>

//                 <div className={sign_up_classes.black_bg}>
//                     <img src="./pickey_01_png.png" alt="pickey" />
//                 </div>

//                 <div className={sign_up_classes.form_container}>

//                 <form onSubmit={formik.handleSubmit}>

//                     <h1> Sign up </h1>

//                     <label htmlFor="firstName"> Full Name </label>

//                     <input id="firstName" name="firstName" type="text"  onChange={formik.handleChange} value={formik.values.firstName} />

//                     {formik.touched.firstName && formik.errors.firstName ? <div className={sign_up_classes.error_msg}> {formik.errors.firstName} </div> : null}

//                     <label htmlFor="lastName"> Last Name </label>

//                     <input id="lastName" name="lastName" type="text"  onChange={formik.handleChange} value={formik.values.lastName} />

//                     {formik.touched.lastName && formik.errors.lastName ? <div className={sign_up_classes.error_msg}> {formik.errors.lastName} </div> : null}
                    
//                     <label htmlFor="email"> email </label>

//                     <input id="email" name="email" type="text" onChange={formik.handleChange} value={formik.values.email} />

//                     {formik.touched.email && formik.errors.email ? <div className={sign_up_classes.error_msg}> {formik.errors.email} </div> : null}

                    
//                     <label htmlFor="phone"> Mobile No </label>

//                     <input id="phone" name="phone" type="text" onChange={formik.handleChange} value={formik.values.phone} />

//                     {formik.touched.phone && formik.errors.phone ? <div className={sign_up_classes.error_msg}> {formik.errors.phone} </div> : null}


//                     <label htmlFor="password"> Password </label>

//                     <input id="password" name="password" type="text" onChange={formik.handleChange} value={formik.values.password} />
                    
//                     {formik.touched.password && formik.errors.password ? <div className={sign_up_classes.error_msg}> {formik.errors.password} </div> : null}



//                     <label htmlFor="re_enter_password"> RE Enter Password </label>
                    
//                     <input id="re_enter_password" name="re_enter_password" type="text" onChange={formik.handleChange} value={formik.values.re_enter_password} />

//                     {formik.touched.re_enter_password && formik.errors.re_enter_password ? <div className={sign_up_classes.error_msg}> {formik.errors.re_enter_password} </div> : null}


//                     <input type="submit" value="Submit" />

//                     <h1> Or </h1>

//                     <Link to="/"> <h1> Already have account? Sign up </h1> </Link>

//                 </form>



//                 </div>

//             </section>            
            
//         </>

//     )
// }
