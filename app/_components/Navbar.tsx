
import {
    Container,
    Group,
    Button,
    Text,
} from '@mantine/core';

export default function Navbar() {
    return (
        <header className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 sticky top-0 z-50 transition-colors">
            <Container size="xl" className="py-3">
                <Group justify="space-between" className="h-14">
                    <Group gap="xs">
                        <Text className="text-2xl font-bold text-accent-800 dark:text-accent-400 tracking-tight">Verdant Life</Text>
                    </Group>
                    <Group gap="xl" visibleFrom="sm">
                        <a href="#" className="font-medium text-stone-600 dark:text-stone-300 hover:text-accent-700 dark:hover:text-accent-400 transition-colors">Shop</a>
                        <a href="#" className="font-medium text-stone-600 dark:text-stone-300 hover:text-accent-700 dark:hover:text-accent-400 transition-colors">Care Tips</a>
                        <a href="#" className="font-medium text-stone-600 dark:text-stone-300 hover:text-accent-700 dark:hover:text-accent-400 transition-colors">About</a>
                        <a href="#" className="font-medium text-stone-600 dark:text-stone-300 hover:text-accent-700 dark:hover:text-accent-400 transition-colors">Contact</a>
                    </Group>
                    <Group>
                        <Button radius="xl" variant="outline" className="border-accent-700 text-accent-700 dark:border-accent-500 dark:text-accent-400 hover:bg-accent-50 dark:hover:bg-accent-950">Log In</Button>
                        <Button radius="xl" className="bg-accent-700 hover:bg-accent-800 dark:bg-accent-600 dark:hover:bg-accent-700 !text-white">Cart (0)</Button>
                    </Group>
                </Group>
            </Container>
        </header>
    )
}