import { useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Loginold = () => {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        username: '',
        password: ''
    });

    const handleChange = (e) => {
        setLoginData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/CustomLoginView",
                loginData
            );

            const data = response.data;

            localStorage.setItem("token", data.token);

            toast.success("Login successful");

            if (data.is_admin === true) {
                navigate("/home");
            } else if (data.is_customer === true) {
                navigate("/profile");
            }

        } catch (error) {

            console.log(error.response?.data);
            toast.error("Invalid login");

        }
    };

    return (
        <Container className="vh-100 d-flex justify-content-center align-items-center">
            <Row className="w-100">
                <Col md={6} className="mx-auto">
                    <h4 className="mb-3">Login</h4>

                    <Form onSubmit={handleSubmit}>

                        <Form.Group className="mb-3">
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                type="text"
                                name="username"
                                placeholder="Enter username"
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                placeholder="Password"
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Button className="mt-3 w-100" type="submit">
                            Login
                        </Button>

                        <Col className="mt-2 text-center">
                            If you don't have an account,
                            <Link to={'/register'}>Register</Link>
                        </Col>
                        {/* <Col className="mt-2 text-center">
                            If you don't have an account,
                            <Link to={'/customerreg'}>Customer Register</Link>
                        </Col> */}

                    </Form>
                </Col>
            </Row>
        </Container>
    );
};

export default Loginold;