import { Formik, Form, useField } from "formik";
import * as Yup from "yup";

import {
    Box,
    Button,
    Field,
    Input,
    NativeSelect,
    Stack
} from "@chakra-ui/react";
import {saveCustomer, updateCustomer} from "../services/client.js";
import {successNotification, errorNotification} from "../services/notification.js";

// Reusable text input
const MyTextInput = ({ label, ...props }) => {
    const [field, meta] = useField(props);

    return (
        <Field.Root invalid={meta.touched && !!meta.error}>
            <Field.Label>
                {label}
            </Field.Label>

            <Input
                {...field}
                {...props}
            />

            <Field.ErrorText>
                {meta.error}
            </Field.ErrorText>
        </Field.Root>
    );
};


// Update customer form
const UpdateCustomerForm = ({ fetchCustomers, initialValues, customerId }) => {
    return (
        <Formik
            initialValues={initialValues}

            validationSchema={Yup.object({
                name: Yup.string()
                    .max(15, "Must be 15 characters or less")
                    .required("Required"),

                email: Yup.string()
                    .email("Invalid email address")
                    .required("Required"),

                age: Yup.number()
                    .typeError("Age must be a number")
                    .min(16, "Must be at least 16 years of age")
                    .max(99, "Must be less than 100 years of age")
                    .required("Required"),
            })}

            onSubmit={(updatedCustomer, { setSubmitting }) => {
                setSubmitting(true);
                updateCustomer(customerId, updatedCustomer)
                    .then(res => {
                        console.log(res);
                        successNotification(
                            "Customer updated",
                            `${updatedCustomer.name} was successfully updated`
                        );
                        fetchCustomers()
                    }).catch(err => {
                    console.log(err);
                    errorNotification(
                        err.code,
                        err.response.data.message
                    );
                }).finally( () => {
                    setSubmitting(false);
                })
            }}
        >
            {({ isValid, isSubmitting, dirty}) => (
                <Form>
                    <Stack gap={4}>

                        <MyTextInput
                            label="Name"
                            name="name"
                            type="text"
                            placeholder="Jane"
                        />

                        <MyTextInput
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="jane@example.com"
                        />

                        <MyTextInput
                            label="Age"
                            name="age"
                            type="number"
                            placeholder="20"
                        />

                        <Button
                            type="submit"
                            width="100%"
                            background="gray.100"
                            color="gray.800"
                            _hover={{ background: "gray.200" }}
                            disabled={!(isValid && dirty ) || isSubmitting}
                            loading={isSubmitting}
                        >
                            Submit
                        </Button>

                    </Stack>
                </Form>
            )}
        </Formik>
    );
};

export default UpdateCustomerForm;
