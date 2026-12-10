import AuthFormComponent from "./AuthFormComponent.tsx";
import useAuthForm from "../Hooks/useAuthForm.ts";

export default function RegisterPage() {
    const auth = useAuthForm("register");
    return (
        <div className="loginPage">
            <h1>Welcome to Thrift Happens!</h1>
            <h2>Please Register</h2>
            <AuthFormComponent currentPage={"register"} nextPage={"login"} {...auth} />
        </div>
    )
}