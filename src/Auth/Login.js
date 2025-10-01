import React, { useState } from 'react'
import { Button, Card, Col, Form, Input, message, Row } from 'antd'
import FormItem from 'antd/es/form/FormItem'
import { useAuthContext } from '../Context/Index'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth, fireStore } from '../Config/FireBaseConfig'
import { doc, setDoc } from 'firebase/firestore'

const initialInputValue = { email: '', password: '' }
const Login = () => {

    const { setState } = useAuthContext()


    const { email, password } = initialInputValue
    const [inputValue, setInputvalue] = useState({ email, password })
    const [isprossesing, setIsprossesing] = useState(false)


    const getInputValue = (e) => setInputvalue((s) => ({ ...s, [e.target.name]: e.target.value }))
    console.log('email', email)
    console.log('password', password)


    const handleSubmit = (e) => {
        e.preventDefault()

        let { email, password } = inputValue


        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



        if (!emailPattern.test(email)) { return message.error('Please Add your email Correctly') }
        if (password.length < 6) { return message.error('Your Password Length must be 6 chart') }

        setIsprossesing(true)



        signInWithEmailAndPassword(auth, email, password)
            .then(async (userCredential) => {
                const user = userCredential.user;
                setState({ isAuth: true, user: { email, uid: user.uid } })


                try {
                    await setDoc(doc(fireStore, "users", user.uid), { status: 'Login Active' }, { merge: true })
                    message.success('Your are SuccessFully Login');
                    setIsprossesing(false)
                } catch (e) {
                    console.error("Error adding document: ", e);
                    setIsprossesing(false)
                }

            })
            .catch((error) => {
                console.error(error)
                message.error("Please Register your Account Invalid User")
                setIsprossesing(false)

            });

        setInputvalue(initialInputValue)


    }

    return (
        <main className='bg-primary'>
            <div className="container inputFrom">
                <Card className='fromCard'>
                    <h1 className='text-primary text-center'>Login</h1>
                    <Form layout='vertical'>
                        <Row>
                            <Col span={24}>
                                <FormItem required label='Email'>
                                    <Input type='email' placeholder='Enter your Email' name='email' onChange={getInputValue} />
                                </FormItem>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <FormItem required label='Password'>
                                    <Input.Password type='Password' placeholder='Enter your Password' name='password' onChange={getInputValue} />
                                </FormItem>
                            </Col>
                        </Row>

                        <Row>
                            <Col span={24}>
                                <Button onClick={handleSubmit} type='primary' loading={isprossesing} block>Login</Button>

                            </Col>
                        </Row>

                    </Form>
                </Card>
            </div>
        </main>
    )
}

export default Login