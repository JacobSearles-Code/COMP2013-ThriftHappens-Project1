import type {LoginFormComponentProps} from "../Types/authTypes.ts";
import {useNavigate} from "react-router-dom";


export default function AuthFormComponent({
                                          formData,
                                          handleOnChange,
                                          handleOnSubmit,
                                          nextPage,
                                          loading,
                                          postResponse
                                      }: LoginFormComponentProps) {
    const navigate = useNavigate();
    return (
        <div>
            <form className="loginForm" onSubmit={handleOnSubmit}>
                <label htmlFor="username">Username: </label>
                <input type="text" name="username" id="username" value={formData.username} onChange={handleOnChange}/>
                <br/>
                <label htmlFor="password">Password: </label>
                <input type="password" name="password" id="password" value={formData.password} onChange={handleOnChange}/>
                <br/>
                <button disabled={loading}>{loading ? "Please wait..." : "Submit"}</button>
            </form>
            <p>{postResponse}</p>
            <button onClick={() => navigate(`/${nextPage}`)}>{nextPage === "login" ? "Go to login page" : "Create a user on the register page"}</button>
        </div>
        )
}