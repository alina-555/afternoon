import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

// shadcn/ui components (adjust import paths to your project structure)
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils"; // optional helper for classNames
import { Eye, EyeOff } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getAdmin } from "../../store/slices/loginSlice/loginApi";
import { adminSelector, setIsAuth } from "../../store/slices/loginSlice/loginSlice";
import { toast, Toaster } from "sonner";
import { useNavigate } from "react-router-dom";

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
  const admin = useSelector(adminSelector)
  const navigate = useNavigate()


  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: Yup.object({
      username: Yup.string()
        .min(3, "Username must be at least 3 characters")
        .required("Username is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {

        console.log("Submitting", values);

        if(admin.userName === values.username && admin.password === values.password){
            navigate('/admin/dashboard')
            dispatch(setIsAuth(true))
            localStorage.setItem("isAuth","true")
        }else{
            toast.error('UserName or Password wrong')
        }
        // simulate success
        setTimeout(() => {
          setLoading(false);

        }, 800);
      } catch (err) {
        setLoading(false);
        // handle error
        console.error(err);
      }
    },
  });
  
  useEffect(()=>{
    dispatch(getAdmin())
  },[dispatch])

  console.log(admin);
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-md !px-5 !py-10">
        <CardHeader>
          <CardTitle>Admin Login</CardTitle>
          <CardDescription>Log in with your username and password</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={formik.handleSubmit} className="space-y-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <Label htmlFor="username">Մուտքնուն</Label>
              <Input
                id="username"
                name="username"
                placeholder="Մուտքանուն"
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={cn("mt-1 !px-2", formik.touched.username && formik.errors.username ? "border-destructive" : "")}
                autoComplete="username"
              />
              {formik.touched.username && formik.errors.username ? (
                <p className="text-sm text-destructive mt-1">{formik.errors.username}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1">
              <Label htmlFor="password">Գաղտնաբառ</Label>
              <div className="relative mt-1">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  autoComplete="current-password"
                  className='!px-2'
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {formik.touched.password && formik.errors.password ? (
                <p className="text-sm text-destructive mt-1">{formik.errors.password}</p>
              ) : null}
            </div>

           

            <div>
              <Button type="submit" className="w-full cursor-pointer" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </Button>
             
            </div>
          </form>
        </CardContent>
      </Card>
      <Toaster/>
    </div>
  );
}