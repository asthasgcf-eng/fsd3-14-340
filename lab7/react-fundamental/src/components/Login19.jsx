import React from 'react';

const Login19 = () => {
    const handleLogin=(formData)=>{
        const username=formData.get('username');
        const password=formData.get('password');
        console.log(username,password);
    };

  return (
    <div >
      <form
        action={handleLogin}
      >
        <h2 >Login form by React19</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter username"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
        />

        <button
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
};
export default Login19;