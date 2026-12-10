import AuthFormComponent from "./AuthFormComponent.tsx";
import useAuthForm from "../Hooks/useAuthForm.ts";

export default function LoginPage() {
    const auth = useAuthForm("login")
    return (
        <div>
            <div className="loginPage">
                <h1>Welcome to Thrift Happens!</h1>
                <h2>Please login</h2>
                <div>
                    <AuthFormComponent currentPage={"login"} nextPage={"register"} {...auth} />
                </div>
            </div>
        </div>
    )
}