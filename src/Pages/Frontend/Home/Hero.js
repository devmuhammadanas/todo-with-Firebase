import React from 'react'
import { Button, Col, Divider, Input, Row } from 'antd'
import todos from '../../../Assets/Todos.png'
import { DeleteOutlined, EyeInvisibleOutlined, ReloadOutlined } from '@ant-design/icons'

const Hero = () => {

    // const {user} = useAuthContext()

  return (
    // <div className='container text-center'>
    //   <h1 style={{textTransform: 'capitalize'}}>{user.fullName}</h1>
    //   <h1>{user.email}</h1>
    //   <h1>{user.uid}</h1>
    //   <h1>{user.status}</h1>
    // </div>
    <>
      <div className="container main_box">
        
      <Row>
        <Col span={12} className='box_1'>
        {/* <div className='box_item_1'></div> */}
        <Input className='box_item_1' />
        <Button color='#5A827E' variant='solid' className='submit_button'><b>Submit</b></Button>
        </Col>
        <Col span={12} className='box_2'>
        <img className='img-fluid ' src={todos} alt="todos" />
        </Col>
      </Row>
      <Divider className='m-0 my-2'  />
      <Row>
        <Col span={12} className='box_3 '>
        <div className="d-flex box_3_button-1 m-0 col-12"><DeleteOutlined className='px-4'/>
        <button>Delete Todos</button>
        </div>
        <div className="d-flex box_3_button-1 col-12"><DeleteOutlined className='px-4'/>
        <button >Delete ALL</button>
        </div>
        <div className="d-flex box_3_button-1 col-12"><EyeInvisibleOutlined className='px-4'/>
        <button>Number Todos</button>
        </div>
        <div className="d-flex box_3_button-1 col-12"><ReloadOutlined className='px-4'/>
        <button>Update Todos</button>
        </div>
        </Col>
        <Col span={12} className='box_4'>
        <Col span={18} className='box_4_item'>
        <div className="container">
          <br />
          <hr />
          <hr />
          <hr />
          <hr />
        </div>
        </Col>
        </Col>
      </Row>
      </div>
    </>
  )
}

export default Hero