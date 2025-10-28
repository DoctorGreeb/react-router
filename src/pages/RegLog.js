import styles from './RegLog.module.css';
import React from 'react';

export default function RegLog() {
    
    const [login, setLogin] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [success, setSuccess] = React.useState('');


    const saveUserToNoSQL = (userData) => {
        try {

            const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
            

            const userExists = existingUsers.find(user => user.login === userData.login);
            if (userExists) {
                throw new Error('Пользователь с таким логином уже существует');
            }

            const updatedUsers = [...existingUsers, userData];

            localStorage.setItem('users', JSON.stringify(updatedUsers));
            
            return true;
        } catch (error) {
            console.error('Ошибка при сохранении пользователя:', error);
            throw error;
        }
    };


    const findUserInNoSQL = (login, password) => {
        try {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(user => user.login === login && user.password === password);
            return user || null;
        } catch (error) {
            console.error('Ошибка при поиске пользователя:', error);
            return null;
        }
    };

    function handleLogin() {
        setError('');
        setSuccess('');

        if (!login || !password) {
            setError('Пожалуйста, заполните все поля');
            return;
        }

        const user = findUserInNoSQL(login, password);
        
        if (user) {
            window.location.reload();
            setSuccess('Вход выполнен успешно!');
            console.log('Пользователь вошел:', user);
            

            localStorage.setItem('currentUser', JSON.stringify(user));
            

        } else {
            setError('Неверный логин или пароль');
        }
    }

    function handleRegister() {
        setError('');
        setSuccess('');

        if (!login || !password) {
            setError('Пожалуйста, заполните все поля');
            return;
        }

        if (password.length < 6) {
            setError('Пароль должен содержать минимум 6 символов');
            return;
        }

        try {
            const userData = {
                id: Date.now().toString(),
                login: login,
                password: password,
                createdAt: new Date().toISOString()
            };

            saveUserToNoSQL(userData);
            setSuccess('Регистрация прошла успешно! Теперь вы можете войти.');
            console.log('Пользователь зарегистрирован:', userData);
            
            setLogin('');
            setPassword('');
            
        } catch (error) {
            setError(error.message);
        }
    }


    const getAllUsers = () => {
        return JSON.parse(localStorage.getItem('users') || '[]');
    };

    return (
        <>
            <h1 className={styles.reg_log}>Регистрация/Вход</h1>
            <p>Это страница регистрации/входа. Здесь вы можете зарегистрироваться и войти в систему.</p>
            
            {error && <div className={styles.error}>{error}</div>}
            {success && <div className={styles.success}>{success}</div>}
            
            <label>Логин</label>
            <input 
                type="text" 
                name="login" 
                placeholder="Введите логин" 
                value={login}
                onChange={(e) => setLogin(e.target.value)}
            />
            
            <label>Пароль</label>
            <input 
                type="password" 
                name="password" 
                placeholder="Введите пароль" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            
            <div>
                <button type='button' onClick={handleLogin}>Войти</button>
                <button type='button' onClick={handleRegister}>Зарегистрироваться</button>
            </div>
            
            <p>Мы стремимся к успешному выполнению наших задач и предоставляем вам удобный и эффективный способ достичь этого.</p>
        </>
    )
}