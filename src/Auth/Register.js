import { Button, Card, Col, Form, Input, message, Row } from 'antd'
import FormItem from 'antd/es/form/FormItem'
import Title from 'antd/es/typography/Title'
import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc, Timestamp } from "firebase/firestore"; 
import { auth, fireStore } from '../Config/FireBaseConfig'
import { useAuthContext } from '../Context/Index'

const initialInputValue = { fullName: '', email: '', password: '', confirmPassword: '' }

const Register = () => {

  const { setState } = useAuthContext()

  const [isprocessing, setIsprocessing] = useState(false)


  const { fullName, email, password, confirmPassword } = initialInputValue
  const [inputValue, setInputvalue] = useState({ fullName, email, password, confirmPassword })
  console.log('inputValue', inputValue)

  const getInputValue = (e) => setInputvalue((s) => ({ ...s, [e.target.name]: e.target.value }))


  const handleSubmit = (e) => {
    e.preventDefault()

    let { fullName, email, password, confirmPassword } = inputValue
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let inputFullname = fullName.toLowerCase()
    let inputEmail = email.toLowerCase()

    fullName = inputFullname.trim()
    email = inputEmail.trim()


    if (!fullName) { return message.error('Please Add your Name Correctly') }
    if (!emailPattern.test(email)) { return message.error('Please Add your email Correctly') }
    if (password.length < 6) { return message.error('Your Password Length must be 6 chart') }
    if (confirmPassword !== password) { return message.error("Your Password Don't Match") }

    const id = Math.random().toString(36)

    const userData = { id, fullName, email, password, confirmPassword , time : Timestamp.now() }


    setIsprocessing(true)

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        console.log(user)
        createDocuments({ ...userData, uid: user.uid })
        // setState({ isAuth: true, user: { email, uid: user.uid } })
        setState({ isAuth: true, user: { email, uid: user.uid } })
        message.success('Your are SuccessFull Login')
        // ...
      })
      .catch((error) => {
        console.error(error)
        message.error('Invalid User')
        // ..
      });

    setInputvalue(initialInputValue)


  }

  const createDocuments = async (userData) => {

    const user = { ...userData, Status: 'Active' }

    console.log('userData =>', userData)
    
    try {
      await setDoc(doc(fireStore, "users", user.uid), user)
      setIsprocessing(false)
    } catch (e) {
      console.error("Error adding document: ", e);
      setIsprocessing(false)
    }

  }


  console.log(inputValue)


  return (
    <main className='bg-primary'>
      <div className="container inputFrom">
        <Card className='fromCard'>
          <Title className='text-primary text-center'>Register</Title>
          <Form layout='vertical'>
            <Row>
              <Col span={24}>
                <FormItem required label='Full Name'>
                  <Input name='fullName' type='text' placeholder='Enter your Name' onChange={getInputValue} />
                </FormItem>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <FormItem required label='Email'>
                  <Input name='email' type='email' placeholder='Enter your Email' onChange={getInputValue} />
                </FormItem>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <FormItem required label='Password'>
                  <Input.Password name='password' type='Password' placeholder='Enter your Password' onChange={getInputValue} />
                </FormItem>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <Form.Item label='Confirm Password' required>
                  <Input.Password name='confirmPassword' type='password' placeholder='Type Your Password Again' onChange={getInputValue} />
                </Form.Item>
              </Col>
              {/* <Col span={24}>
                <FormItem required label='Confirm Password'>
                  <Input.Password className='form-control inputs' name='confirmPassword' type='Password' placeholder='Enter your Password Again' onChange={getInputValue} />
                </FormItem>
              </Col> */}
            </Row>
            <Row>
              <Col span={24}>
                <Button onClick={handleSubmit} type='primary' loading={isprocessing} block>Register</Button>
              </Col>
            </Row>

          </Form>
        </Card>
      </div>
    </main>
  )
}

export default Register