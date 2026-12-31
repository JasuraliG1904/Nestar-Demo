import { Stack } from "@mui/material";
import type { NextPage } from "next";
import withLayoutBasic from "../../libs/components/layout/LayoutBasic";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const AgentList: NextPage = () => {
  console.log("AGENT LIST COMPONENT - PAGES ROUTER");
 const device = useDeviceDetect();

  if (device === "mobile") {
    return <Stack>AGENT LIST MOBILE</Stack>;
  } else {
  return (
    <div style={{ margin: "20px 0" }}>
      <Stack className="container">AGENT LIST</Stack>
    </div>
  );
}
};

export default withLayoutBasic(AgentList);
