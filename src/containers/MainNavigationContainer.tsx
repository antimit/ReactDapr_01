import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom";
import DrawerAppBar from "../components/DrawerAppBar"
import { useState, useEffect } from "react";

const authNavItems = [
    {
        title: "All Projects",
        url: "/projects",
    },
    {
        title: "Profile",
        url: "/SignUp",
    }
];

const nonAuthNavItmes = [
    {
        title: "Login",
        url: "/login"
    },
    {
        title: "Sign up",
        url: "/login"
    },
];

const isAuthenticated = true;


const MainNavigationContainer = () =>{

    const dispatch = useDispatch();
    
    const navigate = useNavigate();

    const [menuContent, setMenuContent] = useState<
    {title: string; url:string} []>([]);

    const handleOnClickNavigate = (href: string)=>
    {
        navigate(href);
    }

    const handleOnClickLogout = () =>
    {
        navigate("/login");
    }

    useEffect(()=>{
        const addMenuItems = isAuthenticated ? authNavItems : nonAuthNavItmes;
        setMenuContent([...addMenuItems]);
    }, [isAuthenticated]);
    return (
       <DrawerAppBar
       appName="Project-Task"
       navItems = {menuContent}
       handleOnClickNavigate={handleOnClickNavigate}
       handleOnClickLogout={handleOnClickLogout}
       />
    );
}

export default MainNavigationContainer