import {
    Container,
    Text,
    Title,
    SimpleGrid,
} from '@mantine/core';

const FEATURES = [
    {
        title: 'Healthy Plants',
        description: 'Hand-selected and inspected by our botanists for quality.',
        icon: '🌿',
    },
    {
        title: 'Expert Support',
        description: 'Lifetime access to our plant care specialists for any advice.',
        icon: '👨‍🌾',
    },
    {
        title: 'Secure Delivery',
        description: 'Specially designed packaging to ensure safe travel.',
        icon: '📦',
    },
];


export default function ChooseUs() {
    return (
        <section className="py-24 bg-accent-50 dark:bg-stone-950 border-t border-b border-accent-100 dark:border-stone-800 transition-colors">
            <Container size="xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <Title order={2} className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-stone-50 mb-6">Why Choose Verdant Life?</Title>
                    <Text className="text-stone-600 dark:text-stone-400 text-lg leading-relaxed">
                        We take the guesswork out of plant parenthood by delivering healthy, happy plants straight from our greenhouse to your door.
                    </Text>
                </div>

                <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
                    {FEATURES.map((feature) => (
                        <div key={feature.title} className="text-center p-6 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-accent-100 dark:border-stone-800 hover:shadow-md transition-shadow">
                            <div className="text-5xl mb-6 bg-accent-50 dark:bg-stone-800 w-20 h-20 mx-auto rounded-full flex items-center justify-center border border-accent-100 dark:border-stone-700">
                                {feature.icon}
                            </div>
                            <Title order={3} className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-3">{feature.title}</Title>
                            <Text className="text-stone-600 dark:text-stone-400 leading-relaxed">{feature.description}</Text>
                        </div>
                    ))}
                </SimpleGrid>
            </Container>
        </section>
    )
}