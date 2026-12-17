import {useState} from "react";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(username, password);
    };

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" name="username" value={username}
            placeholder="Enter username" onChange={(e) => setUsername(e.target.value)} />
            <input type="password" name="password" value={password} placeholder="Enter password" onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    </div>
  );
};

export default Login;