import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { Formik } from "formik";
import * as yup from "yup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminRegister = () => {

    const navigate = useNavigate();

    const schema = yup.object({
        fullName: yup.string().required("Enter full name"),
        email: yup.string().email("Invalid email").required("Enter email"),
        password: yup.string().required("Enter password"),
    });

    



const handleSubmit = async (values) => {

    const userData = {
        username: values.username,
        email: values.email,
        password: values.password,
        is_admin: false,
        is_customer: true
    };

    try {

        await axios.post(
            "http://127.0.0.1:8000/RegisterView",
            userData
        );

        toast.success("Successfully registered");
        navigate("/login");

    } catch (error) {

        console.log(error.response.data);
        toast.error("Registration failed");

    }
};

    return (
        <Container className="vh-100 d-flex justify-content-center align-items-center">
            <Row className="w-100">
                <Col md={6} className="mx-auto mt-4 mb-4">
                    <h4 className="mb-3">Register</h4>

                    <Formik
                        initialValues={{
                            fullName: "",
                            email: "",
                            password: "",
                        }}
                        validationSchema={schema}
                        onSubmit={handleSubmit}
                    >
                        {({ handleSubmit, handleChange, values, errors, touched }) => (
                            <Form noValidate onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="fullName"
                                        value={values.fullName}
                                        onChange={handleChange}
                                        isInvalid={touched.fullName && errors.fullName}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.fullName}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={values.email}
                                        onChange={handleChange}
                                        isInvalid={touched.email && errors.email}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.email}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="password"
                                        value={values.password}
                                        onChange={handleChange}
                                        isInvalid={touched.password && errors.password}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.password}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Button type="submit" className="w-100">
                                    Submit
                                </Button>

                            </Form>
                        )}
                    </Formik>
                </Col>
            </Row>
        </Container>
    );
};

export default AdminRegister;