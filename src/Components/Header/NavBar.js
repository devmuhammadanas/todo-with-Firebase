import React from 'react'
import { Link } from 'react-router-dom'
import { Button, Space } from 'antd'
import { useAuthContext } from '../../Context/Index'
import { DashboardOutlined, LogoutOutlined, UserAddOutlined, UserOutlined } from '@ant-design/icons'

const NavBar = () => {

    const { isAuth, handleLogout } = useAuthContext()

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
                <div className="container">
                    <Link variant="solid" className="navbar-brand text-info" to={'/'}><b>Todos App</b></Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link to={'/'} className="nav-link active" href="#">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/about'} className="nav-link active" href="#">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/contact'} className="nav-link active" href="#">Contact</Link>
                            </li>
                        </ul>
                        <Space>
                            {
                                !isAuth ? <>
                                    <Link to={'/auth/login'}><Button color="volcano" variant='solid'><UserOutlined />Login</Button></Link>
                                    <Link to={'/auth/register'}><Button color="green" variant='solid'><UserAddOutlined />Register</Button> </Link>
                                </> : <>
                                    <Button onClick={handleLogout} color="danger" variant="solid" ><LogoutOutlined />Logout</Button>
                                    <Link to={'/dashboard'}><Button color="gold" variant='solid'><DashboardOutlined />Dashboard</Button></Link>
                                </>
                            }
                        </Space>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default NavBar