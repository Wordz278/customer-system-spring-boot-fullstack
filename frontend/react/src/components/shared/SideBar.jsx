
import { useState } from "react";
import logo from "../../assets/branding/wordzinc-logo.png";
import { Image } from "@chakra-ui/react";
import {
    Avatar,
    Box,
    Button,
    CloseButton,
    Drawer,
    Flex,
    HStack,
    IconButton,
    Menu,
    Portal,
    Text,
    VStack,
} from "@chakra-ui/react";

import {
    FiHome,
    FiTrendingUp,
    FiCompass,
    FiStar,
    FiSettings,
    FiMenu,
    FiBell,
    FiChevronDown,
} from "react-icons/fi";

// Navigation items
const LinkItems = [
    { name: "Home", icon: FiHome },
    { name: "Trending", icon: FiTrendingUp },
    { name: "Explore", icon: FiCompass },
    { name: "Favourites", icon: FiStar },
    { name: "Settings", icon: FiSettings },
];

// Navigation item component
const NavItem = ({ icon: IconComponent, children }) => {
    return (
        <Flex
            as="a"
            href="#"
            align="center"
            p="4"
            mx="4"
            borderRadius="lg"
            cursor="pointer"
            gap="4"
            textDecoration="none"
            _hover={{
                bg: "yellow.400",
                color: "white",
            }}
        >
            <IconComponent />
            <Text>{children}</Text>
        </Flex>
    );
};

// Sidebar component
const SidebarContent = ({ onClose, mobile = false }) => {
    return (
        <Box
            bg="white"
            borderRight="1px solid"
            borderColor="gray.200"
            w={mobile ? "full" : "60"}
            h="full"
            position={mobile ? "relative" : "fixed"}
        >
            <Flex h="20" flexDirection="column" alignItems="center" mx="8" mb={8} mt={2} justifyContent="space-between">
                <Text fontSize="2xl" fontFamily="monospace" fontWeight="bold" mb={5}>
                    Dashboard
                </Text>
                <Image
                    borderRadius="full"
                    boxSize="250px"
                    src={logo}
                    alt="WordzInc Logo"
                />
                {mobile && (
                    <CloseButton onClick={onClose} />
                )}
            </Flex>

            {LinkItems.map((link) => (
                <NavItem key={link.name} icon={link.icon}>
                    {link.name}
                </NavItem>
            ))}
        </Box>
    );
};

// Header / Mobile navigation component
const MobileNav = ({ onOpen }) => {
    return (
        <Flex
            ml={{ base: 0, md: 60 }}
            px="4"
            h="20"
            alignItems="center"
            bg="white"
            borderBottom="1px solid"
            borderColor="gray.200"
            justifyContent={{
                base: "space-between",
                md: "flex-end",
            }}
        >
            <IconButton
                display={{ base: "flex", md: "none" }}
                onClick={onOpen}
                variant="outline"
                aria-label="Open menu"
            >
                <FiMenu />
            </IconButton>

            <Text
                display={{ base: "flex", md: "none" }}
                fontSize="2xl"
                fontFamily="monospace"
                fontWeight="bold"
            >
                Logo
            </Text>

            <HStack gap="6">
                {/* Notifications */}
                <IconButton
                    size="lg"
                    variant="ghost"
                    aria-label="Notifications"
                >
                    <FiBell />
                </IconButton>

                {/* User profile menu */}
                <Menu.Root>
                    <Menu.Trigger asChild>
                        <Button variant="ghost" py="2">
                            <HStack>
                                <Avatar.Root size="sm">
                                    <Avatar.Fallback name="Justina Clark" />
                                    <Avatar.Image
                                        src="https://images.unsplash.com/photo-1619946794135-5bc917a27793?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&s=b616b2c5b373a80ffc9636ba24f7a4a9"
                                    />
                                </Avatar.Root>

                                <VStack
                                    display={{
                                        base: "none",
                                        md: "flex",
                                    }}
                                    alignItems="flex-start"
                                    gap="1px"
                                >
                                    <Text fontSize="sm">
                                        Justina Clark
                                    </Text>

                                    <Text fontSize="xs" color="gray.600">
                                        Admin
                                    </Text>
                                </VStack>

                                <Box display={{ base: "none", md: "flex" }}>
                                    <FiChevronDown />
                                </Box>
                            </HStack>
                        </Button>
                    </Menu.Trigger>

                    <Portal>
                        <Menu.Positioner>
                            <Menu.Content>
                                <Menu.Item value="profile">
                                    Profile
                                </Menu.Item>

                                <Menu.Item value="settings">
                                    Settings
                                </Menu.Item>

                                <Menu.Item value="billing">
                                    Billing
                                </Menu.Item>

                                <Menu.Separator />

                                <Menu.Item value="signout">
                                    Sign out
                                </Menu.Item>
                            </Menu.Content>
                        </Menu.Positioner>
                    </Portal>
                </Menu.Root>
            </HStack>
        </Flex>
    );
};

// Main Sidebar with Header component
const SidebarWithHeader = ({ children }) => {
    const [open, setOpen] = useState(false);

    const onOpen = () => setOpen(true);
    const onClose = () => setOpen(false);

    return (
        <Box minH="100vh" bg="gray.100">

            {/* Desktop Sidebar */}
            <Box display={{ base: "none", md: "block" }}>
                <SidebarContent onClose={onClose} />
            </Box>

            {/* Mobile Sidebar Drawer */}
            <Drawer.Root
                open={open}
                onOpenChange={(e) => setOpen(e.open)}
                placement="start"
                size="xs"
            >
                <Portal>
                    <Drawer.Backdrop />

                    <Drawer.Positioner>
                        <Drawer.Content>
                            <Drawer.Body p="0">
                                <SidebarContent
                                    onClose={onClose}
                                    mobile
                                />
                            </Drawer.Body>
                        </Drawer.Content>
                    </Drawer.Positioner>
                </Portal>
            </Drawer.Root>

            {/* Header */}
            <MobileNav onOpen={onOpen} />

            {/* Main Content */}
            <Box ml={{ base: 0, md: 60 }} p="4">
                {children}
            </Box>

        </Box>
    );
};

export default SidebarWithHeader;
