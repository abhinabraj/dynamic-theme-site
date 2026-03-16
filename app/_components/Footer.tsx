import {
    Container,
    Group,
    Button,
    Text,
    Title,
    SimpleGrid,
    ActionIcon,
    Divider,
} from '@mantine/core';

export default function Footer() {
    return (
        <footer className="bg-stone-900 dark:bg-stone-950 text-stone-300 py-16 border-t border-stone-800 dark:border-stone-900 transition-colors">
            <Container size="xl">
                <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl">
                    <div className="md:col-span-2 pr-8">
                        <Group gap="xs" className="mb-6">
                            <Text className="text-2xl font-bold text-white tracking-tight">Verdant Life</Text>
                        </Group>
                        <Text className="text-stone-400 mb-6 max-w-sm leading-relaxed">
                            Making your home a greener, healthier place since 2021. Your ultimate destination for indoor botanicals.
                        </Text>
                        <Group gap="md">
                            {/* Social placeholders */}
                            <ActionIcon size="lg" variant="subtle" className="text-stone-400 hover:text-white hover:bg-stone-800 rounded-full">
                                <span className="text-xl">𝕏</span>
                            </ActionIcon>
                            <ActionIcon size="lg" variant="subtle" className="text-stone-400 hover:text-white hover:bg-stone-800 rounded-full">
                                <span className="text-xl">in</span>
                            </ActionIcon>
                            <ActionIcon size="lg" variant="subtle" className="text-stone-400 hover:text-white hover:bg-stone-800 rounded-full">
                                <span className="text-xl">ig</span>
                            </ActionIcon>
                        </Group>
                    </div>

                    <div>
                        <Title order={4} className="text-white mb-6 font-bold tracking-wide text-sm uppercase">Shop</Title>
                        <div className="flex flex-col gap-4">
                            <a href="#" className="text-stone-400 hover:text-white transition-colors">All Plants</a>
                            <a href="#" className="text-stone-400 hover:text-white transition-colors">Low Light Plants</a>
                            <a href="#" className="text-stone-400 hover:text-white transition-colors">Pet Friendly</a>
                            <a href="#" className="text-stone-400 hover:text-white transition-colors">Plant Pots</a>
                        </div>
                    </div>

                    <div>
                        <Title order={4} className="text-white mb-6 font-bold tracking-wide text-sm uppercase">Support</Title>
                        <div className="flex flex-col gap-4">
                            <a href="#" className="text-stone-400 hover:text-white transition-colors">Shipping Info</a>
                            <a href="#" className="text-stone-400 hover:text-white transition-colors">Returns & Refunds</a>
                            <a href="#" className="text-stone-400 hover:text-white transition-colors">FAQs</a>
                            <a href="#" className="text-stone-400 hover:text-white transition-colors">Contact Us</a>
                        </div>
                    </div>
                </SimpleGrid>

                <Divider my="xl" color="dark.4" className="border-stone-800" />

                <Group justify="space-between" className="text-sm text-stone-500">
                    <Text>© 2026 Verdant Life. All rights reserved.</Text>
                    <Group gap="xl">
                        <a href="#" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-stone-300 transition-colors">Terms of Service</a>
                    </Group>
                </Group>
            </Container>
        </footer>
    )
}