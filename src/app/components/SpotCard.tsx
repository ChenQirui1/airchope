import { Card, Image, Text, Flex, Badge } from "@mantine/core";
import { UserRound } from "lucide-react";

interface SpotCardProps {
  id: string;
  title: string;
  vacancy: number;
  capacity: number;
  imageUrl: string;
  href?: string;
  imageHeight?: number;
}

const SpotCard = ({
  id,
  title,
  imageUrl,
  imageHeight = 160,
  vacancy,
  capacity,
}: SpotCardProps) => {
  // Calculate badge variant based on availability
  const getBadgeInfo = (vacancy: number, capacity: number) => {
    const availabilityRatio = vacancy / capacity;

    if (availabilityRatio <= 0.5) {
      return { color: "green", text: "Available" };
    } else if (availabilityRatio < 1) {
      return { color: "yellow", text: "In Demand" };
    } else {
      return { color: "red", text: "Full" };
    }
  };

  const badgeInfo = getBadgeInfo(vacancy, capacity);

  return (
    <Card
      id={id}
      radius="md"
      shadow="sm"
      component="a"
      href={imageUrl}
      target="_blank"
      style={{
        maxWidth: 200,
        minWidth: 200,
        width: "100%",
        overflow: "hidden",
      }}
    >
      <Card.Section>
        <Image src={imageUrl} h={imageHeight} alt={title} />
      </Card.Section>
      <Text fw={500} size="lg" mt="xs" mb="md" truncate title={title}>
        {title}
      </Text>

      <Flex gap="xs" align="center">
        <UserRound />
        <Text>
          {vacancy}/{capacity}
        </Text>

        <Badge color={badgeInfo.color} ml="auto">
          {badgeInfo.text}
        </Badge>
      </Flex>

      {/* <Text mt="xs" c="dimmed" size="sm">
        {description}
      </Text> */}
    </Card>
  );
};

export default SpotCard;
