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
import {saveCustomer} from "../services/client.js";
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

// Reusable select input
const MySelect = ({ children, label, ...props }) => {
    const [field, meta] = useField(props);

    return (
        <Field.Root invalid={meta.touched && !!meta.error}>
            <Field.Label>
                {label}
            </Field.Label>

            <NativeSelect.Root>
                <NativeSelect.Field
                    {...field}
                    {...props}
                >
                    {children}
                </NativeSelect.Field>

                <NativeSelect.Indicator />
            </NativeSelect.Root>

            <Field.ErrorText>
                {meta.error}
            </Field.ErrorText>
        </Field.Root>
    );
};

// Create customer form
const CreateCustomerForm = ({fetchCustomers}) => {
    return (
        <Formik
            initialValues={{
                name: "",
                email: "",
                age: "",
                gender: ""
            }}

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

                gender: Yup.string()
                    .oneOf(
                        ["MALE", "FEMALE"],
                        "Invalid gender"
                    )
                    .required("Required")
            })}

            onSubmit={(customer, { setSubmitting }) => {
                setSubmitting(true);
                saveCustomer(customer)
                    .then(res => {
                        console.log(res);
                        successNotification(
                            "Customer saved",
                            `${customer.name} was successfully saved`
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
            {({ isValid, isSubmitting }) => (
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

                        <MySelect
                            label="Gender"
                            name="gender"
                        >
                            <option value="">
                                Select gender
                            </option>

                            <option value="MALE">
                                Male
                            </option>

                            <option value="FEMALE">
                                Female
                            </option>
                        </MySelect>

                        <Button
                            type="submit"
                            width="100%"
                            background="gray.100"
                            color="gray.800"
                            _hover={{ background: "gray.200" }}
                            disabled={!isValid || isSubmitting}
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

export default CreateCustomerForm;
