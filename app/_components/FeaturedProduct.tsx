import {
    Container,
    Group,
    Button,
    Text,
    Title,
    SimpleGrid,
} from '@mantine/core';
import ProductCard from './ProductCard';


const PLANTS = [
    {
        title: 'Monstera Deliciosa',
        description: 'Low-to-bright indirect light',
        price: '$45.00',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=400',
    },
    {
        title: 'Snake Plant',
        description: 'Thrives in low light conditions',
        price: '$25.00',
        image: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&q=80&w=400',
    },
    {
        title: 'Fiddle Leaf Fig',
        description: 'Bright consistent sunlight',
        price: '$65.00',
        image: 'https://images.unsplash.com/photo-1597055919632-4469a48f43ef?auto=format&fit=crop&q=80&w=400',
    },
];

export default function FeaturedProduct() {
    return (
        <section className="py-24 bg-white dark:bg-stone-900 transition-colors">
            <Container size="xl">
                <Group justify="space-between" align="flex-end" className="mb-12">
                    <div>
                        <Title order={2} className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-stone-50 mb-3">Featured Plants</Title>
                        <Text className="text-stone-500 dark:text-stone-400 text-lg">Our most popular botanical companions</Text>
                    </div>
                    <Button variant="subtle" className="text-accent-700 dark:text-accent-400 font-bold hover:bg-accent-50 dark:hover:bg-accent-900/40" rightSection="→">
                        View All
                    </Button>
                </Group>

                <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="xl">
                    {PLANTS.map((plant) => (
                        <ProductCard plant={plant} />
                    ))}
                </SimpleGrid>
            </Container>
        </section>
    )
}