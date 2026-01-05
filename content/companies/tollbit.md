# Tollbit

## Summary
Real-time licensing and policy enforcement at the edge. Tollbit verifies crawler identity, declared purpose, and authentication before serving content, providing high publisher confidence and clear participant labeling.

**Priority:** 1 (High)

## Trust Loop Role
- **Policy Enforcement:** Real-time licensing verification at CDN edge
- **Registration & Labeling:** Clear participant identification
- **Publisher Confidence:** High-trust gating layer

## PCM Integration Points
- Pair Tollbit's metering/licensing logic with CDN primitives to enforce policies
- Emit telemetry that anchors audit and settlement
- Access logs feed into audited settlement workflows

## Notes
- **2026-01-05** — Initial assessment. Key partner for content access and metering layer.

## Open Questions
- Integration timeline with Microsoft CDN infrastructure?
- Pricing model for high-volume AI crawler traffic?
- How does Tollbit handle multi-tenant publisher configurations?

## Action Items
| Item | Owner | Due |
|------|-------|-----|
| Technical integration review | PCM Team | TBD |
| Pricing discussion | Biz Dev | TBD |
