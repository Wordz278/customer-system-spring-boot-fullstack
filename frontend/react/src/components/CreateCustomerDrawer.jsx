
import { useState } from "react";

import {
    Button,
    CloseButton,
    Drawer,
    Portal
} from "@chakra-ui/react";

import CreateCustomerForm from "./CreateCustomerForm.jsx";

const AddIcon = () => (
    <span>+</span>
);

const CloseIcon = () => (
    <span>x</span>
);

const CreateCustomerDrawer = ({fetchCustomers}) => {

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
                    colorPalette="teal"
                    display="inline-flex"
                    alignItems="center"
                    gap={2}
                >
                    <AddIcon />
                    Create Customer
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
                                Create new customer
                            </Drawer.Title>
                        </Drawer.Header>

                        {/* Top-right X close button */}
                        <Drawer.CloseTrigger asChild>
                            <CloseButton size="sm" />
                        </Drawer.CloseTrigger>

                        <Drawer.Body flex="1">
                            <CreateCustomerForm
                                fetchCustomers={fetchCustomers}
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

export default CreateCustomerDrawer;
