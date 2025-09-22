import { Group, Title } from "@mantine/core";
import { UserCircle } from "lucide-react";

const AppHeader = () => {
  return (
    <div
      style={{
        height: 60,
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #eaeaea",
        position: "sticky",
        zIndex: 1000,
      }}
    >
      <Title order={3}>Airchope</Title>
      <Group>
        <UserCircle size={24} />
      </Group>
    </div>
  );
};

export default AppHeader;
