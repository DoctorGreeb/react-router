import { Link, useLocation } from "react-router-dom";
import styles from './Main.module.css';
import { FetchApi } from "./MainContent";
import About from "./About";
import Contacts from "./Contacts";
import RegLog from "./RegLog";
import ProductPage from "./ProductPage";

export default function Main() {
    const location = useLocation();
    const isHomePage = location.pathname === "/";
    const isAboutPage = location.pathname === "/about";
    const isContactsPage = location.pathname === "/contacts";
    const isRegLogPage = location.pathname === "/reg_log";
    const isProductPage = location.pathname.startsWith("/product/");
    
    // Получаем текущего пользователя
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // Проверяем, авторизован ли пользователь
    const isUserLoggedIn = !!user.login;
    
    function isLoggedIn() {
        if (user.login) {
            return 'Привет, ' + user.login;
        } else {
            return 'Гость';
        }
    }

    // Функция для выхода пользователя
    function handleLogout() {
        localStorage.removeItem('currentUser');
        window.location.reload();
    }

    return (
        <div className={styles.main}>
            <header className={styles.main__bg}>
                <h1 className={styles.main__title}>
                    <Link to="/" className={styles.main__titleLink}>Главная страница</Link>
                </h1>
                
                <h3>{isLoggedIn()}</h3>
                
                {isUserLoggedIn && (
                    <button type='button' onClick={handleLogout}>Выйти</button>
                )}

                <nav className={styles.main__link}>
                    <ul>
                        <li>
                            <Link to="/contacts">Контакты</Link>
                        </li>
                        <li>
                            <Link to="/about">О нас</Link>
                        </li>
                        <li>
                            <Link to="/reg_log">Регистрация/Вход</Link>
                        </li>
                    </ul>
                </nav>
            </header>
            
            <main className={styles.main__content}>
                {isHomePage && <FetchApi />}
                {isContactsPage && <Contacts />}
                {isAboutPage && <About />}
                {isRegLogPage && <RegLog />}
                {isProductPage && <ProductPage />}
            </main>
            
            <footer className={styles.main__footer}>
                <p>© 2025 Антон Валов</p>
            </footer>
        </div>
    )
}