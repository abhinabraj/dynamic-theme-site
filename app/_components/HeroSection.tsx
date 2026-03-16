
import {
    Container,
    Group,
    Button,
    Text,
    Title,
} from '@mantine/core';

export default function HeroSection() {
    return (
        <section className="bg-accent-900 dark:bg-stone-950 text-white py-24 md:py-32 relative overflow-hidden transition-colors">
            <div className="absolute inset-0 opacity-20 dark:opacity-10">
                <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=2000" alt="Plant background" className="w-full h-full object-cover" />
            </div>
            <Container size="xl" className="relative z-10">
                <div className="max-w-2xl">
                    <Title className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-white dark:text-stone-100">
                        Bring Nature <br /><span className="text-accent-300 dark:text-accent-400">Indoors</span>
                    </Title>
                    <Text className="text-lg md:text-xl text-accent-50 dark:!text-stone-300 mb-10 max-w-xl leading-relaxed">
                        Transform your living space with our curated collection of vibrant, healthy, and easy-to-care-for indoor plants. Delivered fresh to your door.
                    </Text>
                    <Group>
                        <Button size="xl" radius="xl" className="!bg-white text-accent-900 dark:!bg-stone-100 dark:!text-stone-900 hover:!bg-stone-100 dark:hover:!bg-stone-200 font-bold transition-transform hover:scale-105">Shop Collection</Button>
                        <Button size="xl" radius="xl" variant="outline" className="!border-white !text-white dark:!border-stone-400 dark:!text-stone-300 hover:!bg-white/10 dark:hover:!bg-stone-800">Take the Plant Quiz</Button>
                    </Group>
                </div>
            </Container>
        </section>

    )
}