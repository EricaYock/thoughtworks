# Inconsistency register — www.thoughtworks.com replica

Everything not listed here is frozen; any design delta found by the gate is a defect, not an improvement.

| # | id | template | evidence | minimal change | status |
|---|---|---|---|---|---|
| 1 | industry-360-horizontal-overflow | industry (en-us-clients-*) | Live page at 360 px scrolls to 366 px wide: the client-story cards keep a 342 px minimum column (gate 360, stardust/replica/gates/en-us-clients-retail-ecommerce-360) | `overflow-x: clip` on the page so the viewport stays 360 px; no text cut off | applied (hands-off) |
