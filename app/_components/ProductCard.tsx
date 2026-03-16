import { Card, Group, Text, Button, Badge } from "@mantine/core";


interface ProductCardProps {
    plant: {
        title: string;
        image: string;
        description: string;
        price: string;
    }
}

export default function ProductCard(props: ProductCardProps) {
    const { title, image, description, price } = props.plant;
    return (
        <Card key={title} shadow="sm" padding="lg" radius="md" withBorder className="border-stone-200 transition-shadow hover:shadow-lg group cursor-pointer bg-white">
            <Card.Section className="overflow-hidden bg-stone-100 relative pt-[100%]">
                <img
                    src={image}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </Card.Section>

            <Group justify="space-between" mt="md" mb="xs">
                <Text fw={700} className="text-xl text-stone-900">{title}</Text>
                <Badge variant="light" className="bg-accent-100 text-accent-800">New</Badge>
            </Group>

            <Text size="sm" c="dimmed" className="text-stone-500 mb-4 h-10">
                {description}
            </Text>

            <Group justify="space-between" align="center" mt="auto">
                <Text fw={700} size="xl" className="text-accent-800">{price}</Text>
                <Button radius="xl" className="bg-accent-700 hover:bg-accent-800 !text-white transition-colors">Add to Cart</Button>
            </Group>
        </Card>
    )
}