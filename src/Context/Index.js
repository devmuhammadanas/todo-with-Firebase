import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { auth, fireStore } from '../Config/FireBaseConfig';
import { message } from 'antd';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export const AuthContext = createContext();

const initialStat = { isAuth: false, user: {} }

const AuthProvider = ({ children }) => {

const [state, setState] = useState(initialStat)
const [sacreenLoadind , setSacreenLoadind] = useState(true)




  const readData = useCallback(async (user) => {

    const docSnap = await getDoc(doc(fireStore, "users", user.uid));

    if (docSnap.exists()) {
      setState(s => ({ ...s, isAuth: true, user: docSnap.data() }))
      setSacreenLoadind(false)
    } else {
      // docSnap.data() will be undefined in this case
      console.log("No such document!");
    }

  }, [],)



  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        readData(user)
        // ...
      } else {
        console.log('User Is Signed Out')
        setSacreenLoadind(false)
      }
    });
  }, [readData])


  console.log("test =>", state.user.uid)

  const handleLogout = async (e) => {

    e.preventDefault()

    try {
        await setDoc(doc(fireStore, "users", state.user.uid), { status: 'InActive' }, { merge: true })
        setState({ isAuth: false, user: { email: '', uid: '' } })
      } catch (e) {
        console.error("Error adding document: ", e);
      }

    signOut(auth).then( () => {
      message.success('Your SuccessFully Logout')

    }).catch((error) => {
      message.error('Please retry')
    });
  }



  return (
    <AuthContext.Provider value={{ ...state, setState, handleLogout, sacreenLoadind }}>
      {children}
    </AuthContext.Provider>

  )
}

export const useAuthContext = () => useContext(AuthContext)

export default AuthProvider