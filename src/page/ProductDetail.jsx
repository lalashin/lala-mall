import React, {useEffect, useState} from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Dropdown } from 'react-bootstrap';
import { useParams } from 'react-router'

// 사이즈가 있는지 확인 후 드롭다운으로 보여주기


const ProductDetail = () => {
  let{id} = useParams();
  const [product, setProduct] = useState(null);
  const getProductDetail = async () => {
    let url = `https://my-json-server.typicode.com/lalashin/lala-mall/products/${id}`;
    let response = await fetch(url);
    let data = await response.json();
    console.log("data : ",data);
    setProduct(data);
  }
  useEffect(() => {
    getProductDetail();
  }, [])
  return (
    <Container>
      <Row>
        <Col className='product-img'>
          <img src={product?.img} />
        </Col>
        <Col>
          <div>{product?.title}</div>
          <div>{product?.price}</div>
          <div>{product?.choice == false ? "Conscious choice" : " "}</div>
          
          <Dropdown>
            <Dropdown.Toggle variant="success" id="dropdown-basic">
              사이즈 선택
            </Dropdown.Toggle>

            <Dropdown.Menu>
               {product?.size.map(menu => <Dropdown.Item >{menu}</Dropdown.Item>)}             
            </Dropdown.Menu>
          </Dropdown>
           <Button variant="dark" className='order-btn'>추가</Button>
        </Col>
       
        
       
      </Row>
    </Container>
  )
}

export default ProductDetail
