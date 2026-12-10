import useAuthForm from "../Hooks/useAuthForm.ts";
import AuthFormComponent from "./AuthFormComponent.tsx";

export default function PageNotFound() {
    const auth = useAuthForm("register");
    return (
        <div>
            <div className="loginPage">
                <h1>Welcome to Thrift Happens!</h1>
                <h2>Please Login</h2>
                <AuthFormComponent currentPage={"login"} nextPage={"register"} {...auth} />
            </div>
        </div>
    )
}