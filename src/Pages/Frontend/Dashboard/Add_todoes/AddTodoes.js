import { Button, Card, Col, Flex, Form, Input, message, Row } from 'antd'
import Title from 'antd/es/typography/Title'
import { doc, setDoc, Timestamp } from 'firebase/firestore'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fireStore } from '../../../../Config/FireBaseConfig'
import { useAuthContext } from '../../../../Context/Index'

const initialValue = { title: "  ", location: " ", textAria: " " }

const AddTodoes = () => {
    const navigate = useNavigate()
    const { user } = useAuthContext()

    const [isLoading, setIsLoading] = useState(false)



    
    const [imageFile, setImageFile] = useState('');
    
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();

            reader.onloadend = () => {
                setImageFile(reader.result); // Full Base64 string with data prefix
            };

            reader.readAsDataURL(file); // Converts image to Base64
        } else {
            alert("Please upload an image file.");
        }
    };



    const [getInputValue, setGetInputValue] = useState({ ...initialValue, id: user.uid })
    const handleGetValue = (e) => setGetInputValue((s) => ({ ...s, [e.target.name]: e.target.value }))
    console.log('getInputValue', getInputValue)



    const handleSubmit = async (e) => {

        e.preventDefault()

        const ramdumId = Math.random().toString(36)

        let { title, location, textAria } = getInputValue

        title = title.trim().toLowerCase()
        location = location.trim().toLowerCase()
        textAria = textAria.trim().toLowerCase()

        if (!title) { return message.error('please add your Title') }
        if (!location) { return message.error('please add your Location') }
        if (!textAria) { return message.error('please add your Description') }
        if (!imageFile) { return message.error('please add your image') }

        let userTodos = { title, location, textAria, time: Timestamp.now(), status: "incomplete", id: ramdumId, uid: user.uid, image: imageFile }
        console.log('userTodos', userTodos)

        setIsLoading(true)
        try {
            await setDoc(doc(fireStore, "todos", userTodos.id), userTodos);
            message.success('Todos Has been SuccessFully Add')
            setIsLoading(false)

        } catch (e) {
            console.error("Error adding document: ", e);
            message.error('Please Retry')
            setIsLoading(false)
        }

        setGetInputValue(initialValue)
        setImageFile('')
    }


    return (
        <main className='bg-primary'>
            <div className="container inputFrom">
                <Card className='fromCard'>
                    <Title className='text-primary text-center'>Add Todos</Title>
                    <Form layout='vertical'>
                        <Row>
                            <Col span={24}>
                                <Form.Item label='Title' required>
                                    <Input name='title' type='text' placeholder='Type Your Title' value={getInputValue.title} onChange={handleGetValue} />
                                </Form.Item>
                            </Col>

                            <Col span={24}>
                                <Form.Item label='Location' required>
                                    <Input name='location' type='location' placeholder='Type Your Location' value={getInputValue.location} onChange={handleGetValue} />
                                </Form.Item>
                            </Col>

                            <Col span={24}>
                                <Form.Item label='Description' required>
                                    <Input.TextArea name='textAria' style={{ minHeight: "100px", resize: 'none' }} type='password' placeholder='Type Your Password' value={getInputValue.textAria} onChange={handleGetValue} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label='Upload Image' required>
                                    <Input type='file' name='getFile' className='form-control' onChange={handleImageChange} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Flex justify='space-between'>
                                    <Col span={11} block>
                                        <Button type="primary" loading={isLoading} onClick={handleSubmit} block>Add Todos</Button>
                                    </Col>
                                    <Col span={11} block>
                                        <Button type="primary" onClick={() => navigate('/dashboard/alltodoes')} block>All Todos</Button>
                                    </Col>
                                </Flex>
                            </Col>
                        </Row>
                    </Form>
                </Card>
            </div>
        </main >

    )
}

export default AddTodoes