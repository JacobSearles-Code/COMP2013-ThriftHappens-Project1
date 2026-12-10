import FormComponent from "./AuthFormComponent.tsx";
import useAuthForm from "../Hooks/useAuthForm.ts";

export default function PageNotFound() {
    const auth = useAuthForm("register");
    return (
        <div>
            <h2>Register Page</h2>
            <FormComponent currentPage={"register"} nextPage={"login"} {...auth} />
        </div>
    )
}