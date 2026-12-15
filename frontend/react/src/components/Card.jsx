
import { useState } from "react";

import {
    Heading,
    Avatar,
    Box,
    Center,
    Image,
    Flex,
    Text,
    Stack,
    Tag,
    Button,
    Dialog,
    Portal,
    CloseButton
} from "@chakra-ui/react";
import {deleteCustomer} from "../services/client.js";
import {errorNotification, successNotification} from "../services/notification.js";
import UpdateCustomerDrawer from "./UpdateCustomerDrawer.jsx";

export default function CardWithImage({id, name, email, age, gender, imageNumber, fetchCustomers}) {

    const randomUserGender = gender === "MALE" ? "men" : "women";

    const [isOpen, setIsOpen] = useState(false);

    return (
        <Center py={6}>
            <Box
                maxW="300px"
                minW="300px"
                w="full"
                m={2}
                bg="white"
                boxShadow="lg"
                borderRadius="md"
                overflow="hidden"
            >
                <Image
                    h="120px"
                    w="full"
                    src="https://images.unsplash.com/photo-1612865547334-09cb8cb455da?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
                    objectFit="cover"
                    alt="Profile cover"
                />

                <Flex justify="center" mt="-12">
                    <Avatar.Root
                        width="100px"
                        height="100px"
                        border="2px solid"
                        borderColor="white"
                    >
                        <Avatar.Fallback name="John Doe" />
                        <Avatar.Image
                            src={
                            `https://randomuser.me/api/portraits/${randomUserGender}/${imageNumber}.jpg`
                            }
                            alt="Author"
                        />
                    </Avatar.Root>
                </Flex>

                <Box p={6}>
                    <Stack gap={2} align="center" mb={5}>
                        <Tag.Root borderRadius="full">
                            <Tag.Label>{id}</Tag.Label>
                        </Tag.Root>
                        <Heading fontSize="2xl" fontWeight={500}>
                            {name}
                        </Heading>

                        <Text color="gray.500">{email}</Text>
                        <Text color="gray.500">Age {age} | {gender}</Text>
                    </Stack>
                </Box>

                <Stack direction={'row'} justify={'center'} spacing={6} p={4}>
                    <Stack>
                        <UpdateCustomerDrawer
                            initialValues={{ name, email, age }}
                            customerId={id}
                            fetchCustomers={fetchCustomers}
                        />
                    </Stack>
                    <Stack>
                        <Button
                            colorPalette="red"
                            rounded="full"
                            onClick={() => setIsOpen(true)}
                        >
                            Delete
                        </Button>

                        <Dialog.Root
                            role="alertdialog"
                            open={isOpen}
                            onOpenChange={(e) => setIsOpen(e.open)}
                        >
                            <Portal>
                                <Dialog.Backdrop />

                                <Dialog.Positioner>
                                    <Dialog.Content>
                                        <Dialog.Header>
                                            <Dialog.Title>
                                                Delete Customer
                                            </Dialog.Title>
                                        </Dialog.Header>

                                        <Dialog.Body>
                                            Are you sure you want to delete {name}? You can't undo this
                                            action afterwards.
                                        </Dialog.Body>

                                        <Dialog.Footer>
                                            <Dialog.ActionTrigger asChild>
                                                <Button variant="outline">
                                                    Cancel
                                                </Button>
                                            </Dialog.ActionTrigger>

                                            <Button
                                                colorPalette="red"
                                                onClick={ ()=> {
                                                    deleteCustomer(id)
                                                        .then(res => {
                                                            console.log(res)
                                                            successNotification(
                                                                'Customer deleted',
                                                                `${name} was successfully deleted`
                                                            )
                                                            fetchCustomers();
                                                        }).catch(err => {
                                                        errorNotification(
                                                            err.code,
                                                            err.response.data.message
                                                        )
                                                    }).finally( ()=> {
                                                        setSubmitting(false);
                                                    })
                                                }}
                                            >
                                                Delete
                                            </Button>
                                        </Dialog.Footer>

                                        <Dialog.CloseTrigger asChild>
                                            <CloseButton size="sm" />
                                        </Dialog.CloseTrigger>
                                    </Dialog.Content>
                                </Dialog.Positioner>
                            </Portal>
                        </Dialog.Root>
                    </Stack>
                </Stack>
            </Box>
        </Center>
    );
}
