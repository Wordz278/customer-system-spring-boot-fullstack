
import { useState } from "react";

import {
    Button,
    CloseButton,
    Drawer,
    Portal
} from "@chakra-ui/react";

import UpdateCustomerForm from "./UpdateCustomerForm.jsx";

const AddIcon = () => (
    <span>+</span>
);

const CloseIcon = () => (
    <span>x</span>
);

const UpdateCustomerDrawer = ({ fetchCustomers, initialValues, customerId }) => {

    const [open, setOpen] = useState(false);

    return (
        <Drawer.Root
            placement="end"
            size="xl"
            open={open}
            onOpenChange={(e) => setOpen(e.open)}
        >

            <Drawer.Trigger asChild>
                <Button
                    bg={'gray.200'}
                    color="black"
                    rounded={'full'}
                    display="inline-flex"
                    alignItems="center"
                >
                    Update Customer
                </Button>
            </Drawer.Trigger>

            <Portal>
                <Drawer.Backdrop />

                <Drawer.Positioner>
                    <Drawer.Content
                        display="flex"
                        flexDirection="column"
                        height="100dvh"
                    >

                        <Drawer.Header>
                            <Drawer.Title>
                                Update customer
                            </Drawer.Title>
                        </Drawer.Header>

                        {/* Top-right X close button */}
                        <Drawer.CloseTrigger asChild>
                            <CloseButton size="sm" />
                        </Drawer.CloseTrigger>

                        <Drawer.Body flex="1">
                            <UpdateCustomerForm
                                fetchCustomers={fetchCustomers}
                                initialValues={initialValues}
                                customerId={customerId}
                            />
                        </Drawer.Body>

                        {/* Bottom-right Close button */}
                        <Drawer.Footer marginTop="auto">
                            <Button
                                colorPalette="teal"
                                display="inline-flex"
                                alignItems="center"
                                gap={2}
                                onClick={() => setOpen(false)}
                            >
                                <CloseIcon />
                                Close
                            </Button>
                        </Drawer.Footer>

                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>

        </Drawer.Root>
    );
};

export default UpdateCustomerDrawer;
