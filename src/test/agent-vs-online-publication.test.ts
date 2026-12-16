import { describe, expect, it } from "vitest";
import { AGENT_VS_ONLINE_PATH, AGENT_VS_ONLINE_PUBLICATION_DATE, agentVsOnlineCopy } from "../content/travelAgentVsOnline";

describe("travel agent vs. booking online article", () => {
  it("keeps the approved URL and release date", () => {
    expect(AGENT_VS_ONLINE_PATH).toBe("/blog/travel-agent-vs-booking-online");
    expect(AGENT_VS_ONLINE_PUBLICATION_DATE).toBe("2026-12-16");
  });
  it("uses 'travel agent' / 'agente de viaje', never advisor / asesor, and no leftover placeholder", () => {
    const text = JSON.stringify(agentVsOnlineCopy);
    expect(text).not.toMatch(/advisor|asesor|\[DANIEL/i);
  });
});
