import React from "react";
import { Stack } from "@mui/material";

// TODO: darsdagi kod bilan solishtirish
const TopAgentCard = () => {
  return (
    <Stack className="top-agent-card">
      <img src="/img/profile/girl.svg" alt="" />
      <strong>Martin</strong>
      <span>Agent</span>
    </Stack>
  );
};

export default TopAgentCard;
