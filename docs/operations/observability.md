# Observability

Observability exists to support trust, diagnosis, and operational control.

## Pillars

- structured logs
- metrics
- audit trails
- traceability across services and workflows

Operational telemetry explains system behavior. Audit records explain institutional action. Both are necessary and must remain distinct.

## Baseline implementation

The repository includes a shared OpenTelemetry package so trace propagation is available from the first executable service slice.
