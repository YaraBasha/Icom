// 'use client';
// import { useState } from "react";

// import {useForm} from "react-hook-form";
// import { email, z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Eye, EyeOff, Loader2 } from "lucide-react";
// import toast from "react-hot-toast";
// import { register } from "module";
// import { error } from "console";

// const schema = z
// .object({
//     name: z
//     .string()
//     .min(2, "Name is Required")
//     .regex(/^[A-Za-z\s]+$/, "Name Can not contain numbers"),

//     email: z.string().email("Enter a valid email"),

//     password: z.string()
//     .min(8, "Password must be at least 8 characters"),
// })
// .refine((data) => data.password === data.confirmPassword, {
//     message: "Passwords dont match",
//     path: ["confirmPassword"],
// });

// export default function RegistrationForm() {

//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const [loading, setLoading] = useState(false);

//     // const [formData, setFormData] = useState({
//     //     name: "",
//     //     email: "",
//     //     password: "",
//     // });

//     const {
//         register,
//         handleSubmit,
//         formState: {errors, isValid },
//     } = useForm({
//         resolver: zodResolver(schema),
//         mode: "onChange",
//     }); 
    

//     const onSubmit = async (data: any) => {
//         setLoading(true);

//         try{
//             const res = await fetch("https://dummyjson.com/users/add" , {
//                 method: "POST",
//                 headers: {"Content-Type": "application/json"},
//                 body: JSON.stringify({
//                     email: data.email,
//                     password: data.password,
//                     confirmPassword: data.confirmPassword,
//                 }),
//             });
//             if (!res.ok) throw new Error ("API ERROR");

//             toast.success("Submitted successfully!!");
//         }catch (error: any) {
//             toast.error(error.message || "something went wrong");
//         }finally {
//             setLoading(false);
//         }
//         };

//     // function handleChanges (event: React.ChangeEvent<HTMLInputElement>){
//     //     const{name, value} = event.target;
//     // }

//     // function handleSubmit (event: React.FormEvent){
//     //     event.preventDefault();

//     //     console.log("Form Submitted:", formData);
//     //     alert(`Registration submitted for: ${formData.name}`);
//     // }
//     return(
//         <form onSubmit={handleSubmit(onsubmit)} className="flex flex-col gap-4 max-w-sm mx-auto mt-10">

//             <h2 className="text-xl font-semibold">Create an Account:</h2>
//             {/*Name*/}
//             <div>
//             <label className="block mb-1 font-medium">Name:</label>        
//             <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             // value={formData.name}
//             // onChange={(e)=> setFormData((prev) => ({...prev, [e.target.name]: e.target.value,}))}
//             className="border px-4 py-2 rounded w-full"
//             {...register("name")}
//                 />
//                 {error.name && (
//                     <p className="text-red-600 text-sm mt-1">{error.name.message}</p>
//                 )}
//             </div>


// {/*Email*/}
// <div>
//     <label className="block mb-1 font-medium">Email:</label>
//             <input
//                 type="email"
//                 name="email"
//                 placeholder="Email Address"
//                 // value={formData.email}
//                 // onChange={(e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value, }))}
//                 //
//                  className="border rounded py-2 px-4 w-full"
//                  {...register("email")} />
//                  {error.email && (
//                     <p className="text-red-600 text-sm mt-1">{error.email.message}</p>
//                  )}
//             </div>


//             {/* PASSWORD */}

//             <div>
//                 <label className="block mb-1 font-medium">Password</label>
// <div>
//             <input
//                     type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Create a password"
//                 // value={formData.password}
//                 // onChange={(e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value, }))}
//                 //
//                  className="border py-2 rounded w-full px-4" 
//                  {...register("password")}
//                  />

//                  <button type="button" className="absolute right-3 top-2"
//                  onClick={() => setShowPassword(!showPassword)}>
//                     {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
//                  </button>
// </div>
// {error.password && (
//     <p className="text-red-600 text-sm mt-1">{error.password.message}</p>
// )}
// </div>

//             {/* CONFIRM PASSWORD */}
//             <div>
//                 <label className="block mb-1 font-medium">Confirm Password</label>

//                 <div className="relative">
//                     <input
//                         type={showConfirmPassword ? "text" : "password"}
//                         className="w-full px-4 py-2 border rounded-lg"
//                         {...register("confirmPassword")}
//                     />

//                     <button
//                         type="button"
//                         className="absolute right-3 top-2"
//                         onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                     >
//                         {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//                     </button>
//                 </div>

//                 {error.confirmPassword && (
//                     <p className="text-red-600 text-sm mt-1">
//                         {error.confirmPassword.message}
//                     </p>
//                 )}
//             </div>


//                 <button 
//                 type="submit" 
//                 disabled={!isValid || loading}
//                 className={`w-full py-3 rounded-lg text-white font-medium 
//           ${!isValid || loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
//         `}
//             >
//                 {loading ? (
//                     <div className="flex items-center justify-center gap-2">
//                         <Loader2 className="animate-spin" size={20} /> Submitting...
//                     </div>
//                 ) : (
//                     "Submit"
//                 )}
//                 // className="bg-blue-600 text-white px-6 p-2 rounded-lg hover:bg-blue-700 w-32"> Submit </button>
//         </form>
//     );
// }

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
// import { Toaster } from "react-hot-toast";
// -------------------------
// ZOD VALIDATION SCHEMA
// -------------------------
const schema = z
    .object({
        name: z
            .string()
            .min(2, "Name is required")
            .regex(/^[A-Za-z\s]+$/, "Name cannot contain numbers"),

        email: z.string().email("Enter a valid email"),

        password: z.string().min(8, "Password must be at least 8 characters"),

        confirmPassword: z.string().min(1, "Confirm your password"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

type FormValues = z.infer<typeof schema>;

// -------------------------
// COMPONENT
// -------------------------
export default function RegistrationForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        mode: "onChange",
    });

    const onSubmit = async (data: FormValues) => {
        setLoading(true);

        const loadingToast = toast.loading("Submitting...");

        try {
            const res = await fetch("https://dummyjson.com/users/add", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: data.email,
                    password: data.password,
                    confirmPassword: data.confirmPassword,
                }),
            });

            if (!res.ok) throw new Error("API Error");

            toast.dismiss(loadingToast);
            toast.success("Account created successfully 🎉");

            reset();

        } catch (error: any) {
            toast.dismiss(loadingToast);
            toast.error(error.message || "Something went wrong ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 max-w-sm mx-auto mt-10"
        >
            <h2 className="text-xl font-semibold">Create an Account</h2>

            {/* NAME */}
            <div>
                <label className="block mb-1 font-medium">Name</label>
                <input
                    type="text"
                    className="border px-4 py-2 rounded w-full"
                    {...register("name")}
                />
                {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                )}
            </div>

            {/* EMAIL */}
            <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                    type="email"
                    className="border px-4 py-2 rounded w-full"
                    {...register("email")}
                />
                {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                )}
            </div>

            {/* PASSWORD */}
            <div>
                <label className="block mb-1 font-medium">Password</label>
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        className="border py-2 rounded w-full px-4"
                        {...register("password")}
                    />

                    <button
                        type="button"
                        className="absolute right-3 top-2"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>

                {errors.password && (
                    <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
                )}
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
                <label className="block mb-1 font-medium">Confirm Password</label>
                <div className="relative">
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        className="border py-2 rounded w-full px-4"
                        {...register("confirmPassword")}
                    />

                    <button
                        type="button"
                        className="absolute right-3 top-2"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>

                {errors.confirmPassword && (
                    <p className="text-red-600 text-sm mt-1">
                        {errors.confirmPassword.message}
                    </p>
                )}
            </div>

            {/* SUBMIT BUTTON */}
            <button
                type="submit"
                disabled={!isValid || loading}
                className={`w-full py-3 rounded-lg text-white font-medium 
          ${!isValid || loading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
            >
                {loading ? (
                    <div className="flex items-center justify-center gap-2">
                        <Loader2 className="animate-spin" size={20} /> Submitting...
                    </div>
                ) : (
                    "Submit"
                )}
            </button>
        </form>
    );
}
