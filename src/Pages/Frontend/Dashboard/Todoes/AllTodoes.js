
import React, { useCallback, useEffect, useState } from 'react'
import { CheckOutlined, CloseCircleOutlined, ContactsOutlined, DeleteOutlined, FileTextOutlined, HistoryOutlined, HomeOutlined, LogoutOutlined, PlusOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { Breadcrumb, Button, Layout, Menu, theme, Space, Flex, message, Col, Row, Spin } from 'antd';
import { useNavigate } from 'react-router-dom';
import { collection, deleteDoc, doc, getDocs, query, setDoc, Timestamp, where } from 'firebase/firestore';
import { fireStore } from '../../../../Config/FireBaseConfig';
import { useAuthContext } from '../../../../Context/Index';

const { Header, Content, Footer, Sider } = Layout;
function getItem(label, key, icon, children) {

    return {
        key,
        icon,
        children,
        label,
    };
}






const AllTodoes = () => {

    const items = [
        getItem('All Todos', '1', <FileTextOutlined onClick={() => navigate('/dashboard/alltodoes')} />),
        getItem('Add Todos', '2', <PlusOutlined onClick={() => navigate('/dashboard/addtodoes')} />),
        getItem('Home', 'sub1', <HomeOutlined onClick={() => navigate('/')} />, [
            getItem('Tom', '3',),
            getItem('Bill', '4'),
            getItem('Alex', '5'),
        ]),
        getItem('About', 'sub2', <QuestionCircleOutlined onClick={() => navigate('/about')} />,),
        getItem('Contact', '9', <ContactsOutlined onClick={() => navigate('/contact')} />),
    ];


    const [collapsed, setCollapsed] = useState(false);
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const { user, handleLogout } = useAuthContext()

    const [todosData, setTodosData] = useState([])
    const [dataLoading, setDataLoading] = useState(false)

    const getTodos = useCallback(async () => {


        if (user.uid) {

            const q = query(collection(fireStore, "todos"), where("uid", "==", user.uid));
            setDataLoading(true)
            let array = []
            const querySnapshot = await getDocs(q);
            querySnapshot.forEach((doc) => {
                // doc.data() is never undefined for query doc snapshots
                console.log(doc.id, " => ", doc.data());
                array.push(doc.data())
            });
            setDataLoading(false)

            setTodosData(array)
        }


    }, [user.uid])

    useEffect(() => { getTodos() }, [user])

    const handleUpdate = async (e) => {

        const updateData = { status: 'Completed', time: Timestamp.now() }
        try {
            await setDoc(doc(fireStore, "todos", e.id), updateData, { merge: true });
            message.success('Status Has been SuccessFully Updated')

        } catch (e) {
            console.error("Error adding document: ", e);
        }
        getTodos()
    }


    const handleIncomplete = async (e) => {

        const updateData = { status: 'In-Completed', time: Timestamp.now() }
        try {
            await setDoc(doc(fireStore, "todos", e.id), updateData, { merge: true });
            message.success('Status Has been SuccessFully Updated')

        } catch (e) {
            console.error("Error adding document: ", e);
        }
        getTodos()

    }

    const handleDelete = async (e) => {

        await deleteDoc(doc(fireStore, "todos", e.id));
        message.success('Todos Has been SuccessFully Deleted')
        getTodos()

    }

    const deleteAllDocuments = async (collectionName) => {
        try {
            const querySnapshot = await getDocs(collection(fireStore, "todos"));
            const deletePromises = querySnapshot.docs.map((document) =>
                deleteDoc(doc(fireStore, "todos", document.id)),
            );
            await Promise.all(deletePromises);
            console.log("All documents deleted.");
            message.success('All Todos SuccessFully Deleted')
        } catch (error) {
            console.error("Error deleting documents:", error);
            message.success('please Retry')
        }
        getTodos()
    };




    const navigate = useNavigate()
    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
                <div className="demo-logo-vertical" />
                <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={items} />
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer }} >
                    <div className="container">
                        <Flex justify={"end"}>
                            <Space>
                                <Button color='primary' variant='solid' onClick={() => navigate("/")}><HomeOutlined /> Home</Button>
                                <Button onClick={handleLogout} color='danger' variant='solid'><LogoutOutlined />Logout</Button>
                            </Space>
                        </Flex>
                    </div>
                </Header>
                <Content style={{ margin: '0 16px' }}>
                    <Breadcrumb style={{ margin: '16px 0' }} items={[{ title: 'User' }, { title: 'Todos' }]} />
                    <div
                        style={{
                            padding: 24,
                            minHeight: 360,
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                        }}
                    >
                        <Row className='m-0 p-0'>
                            <Col span={20}>
                                <Space>
                                    <Button type='primary' onClick={() => navigate("/dashboard/addtodoes")}><PlusOutlined /> Add Todos</Button>
                                    <Button type='primary' onClick={() => navigate("/")}><HomeOutlined /> Home</Button>
                                </Space>
                            </Col>
                            <Col span={4} className='text-end'>
                                <Button color='danger' variant='solid' onClick={() => deleteAllDocuments('todos')}><DeleteOutlined /> All Delete</Button>
                            </Col>
                        </Row>
                        <br />
                        <br />
                        <table className="table text-center">
                            <thead>
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">image</th>
                                    <th scope="col">Title</th>
                                    <th scope="col">Location</th>
                                    <th scope="col">Description</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Buttons</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dataLoading ? <tr>
                                    <td colSpan="7">
                                        <Spin spinning={true} tip="Loading...">
                                            <div style={{ padding: 50 }}>
                                                <p>Content is loading</p>
                                            </div>
                                        </Spin>
                                    </td>
                                </tr> :
                                    todosData.map((e, i) => {
                                        return <tr key={i}>
                                            <td>{i + 1}</td>
                                            <td><img style={{ width: "40px", height: "40px" }} className='rounded-circle' src={e.image} alt="Profile-image" /></td>
                                            <td style={{ textTransform: "capitalize" }}>{e.title}</td>
                                            <td style={{ textTransform: "capitalize" }}>{e.location}</td>
                                            <td style={{ textTransform: "capitalize" }}>{e.textAria}</td>
                                            <td style={{ textTransform: "capitalize" }}>{e.status}</td>
                                            <td>
                                                <Space>
                                                    <Button color='green' variant='solid' onClick={() => handleUpdate(e)}  ><CheckOutlined /> Complete</Button>
                                                    <Button color='primary' variant='solid' onClick={() => handleIncomplete(e)}><HistoryOutlined />InComplete</Button>
                                                    <Button color='danger' variant='solid' onClick={() => handleDelete(e)}><CloseCircleOutlined />Delete</Button>
                                                </Space>
                                            </td>

                                        </tr>
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </Content>
                <Footer style={{ textAlign: 'center' }}>
                    ©{new Date().getFullYear()} Created by DevMuhammadAnas...
                </Footer>
            </Layout>
        </Layout>
    )
}

export default AllTodoes