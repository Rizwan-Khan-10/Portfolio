import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { ScrollToTop } from './components/index'
import Backdrop from "./components/Backdrop";
import useThemeStore from "./store/theme";

function Layout() {
    const { isDark } = useThemeStore();

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    return (
        <MotionConfig reducedMotion="user">
            <Backdrop />
            <ScrollToTop />
            <Outlet />
        </MotionConfig>
    )
}

export default Layout
