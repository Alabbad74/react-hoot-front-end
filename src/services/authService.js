const BASE_URL = 'http://localhost:3000/api/auth';

const signUp = async (formData) => {
    console.log(formData)
    try {
        const res = await fetch(`${BASE_URL}/sign-up`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });
        
        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.error || 'Something went wrong');
        }
        
        if (data.token) {
            localStorage.setItem('token', data.token);
            const user = JSON.parse(atob(data.token.split('.')[1]));
            return user;
        }
        
        return data;

    } catch (err) {
        console.error('SignUp error:', err);
        throw err;
    }
}
const signIn = async (formData) => {
    console.log(formData)
    try {
        const res = await fetch(`${BASE_URL}/sign-in`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });
        
        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.error || 'Something went wrong');
        }
        
        if (data.token) {
            localStorage.setItem('token', data.token);
            const user = JSON.parse(atob(data.token.split('.')[1]));
            return user;
        }
        
        return data;

    } catch (err) {
        console.error('SignIn error:', err);
        throw err;
    }
}
const getUser = () => {
    const token = localStorage.getItem('token');
    if (token) {
        try {
            const user = JSON.parse(atob(token.split('.')[1]));
            return user;
        } catch (error) {
            console.error('Error decoding token:', error);
            localStorage.removeItem('token');
            return null;
        }
    } else {
        return null;
    }
}

export { 
    signUp,
    signIn, 
    getUser,
}