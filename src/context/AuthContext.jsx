import { createContext, useEffect, useState } from "react";

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";

import { auth } from "../firebase/firebaseConfig";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [usuario, setUsuario] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {

      setUsuario(user);

      setLoading(false);

    });

    return unsubscribe;

  }, []);

  const login = (email, password) => {

    return signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  };

  const register = (email, password) => {

    return createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  };

  const logout = () => {

    return signOut(auth);

  };

  return (

    <AuthContext.Provider
      value={{
        usuario,
        login,
        register,
        logout
      }}
    >

      {
        loading
          ? <p>Cargando...</p>
          : children
      }

    </AuthContext.Provider>

  );

};