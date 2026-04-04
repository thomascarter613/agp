import "@typespec/http";
import "@typespec/rest";
import "@typespec/openapi3";

using TypeSpec.Http;
using TypeSpec.Rest;

@service(#{ title: "Ardtire Governance API" })
@server("https://staging-api.ardtiresociety.org", "Staging")
@server("https://api.ardtiresociety.org", "Production")
namespace Ardtire.Governance;

model HealthResponse {
  status: "ok";
  service: "ardtire-governance-platform";
  version: "0.1.0";
}

model MetaResponse {
  name: "Ardtire Governance API";
  version: "0.1.0";
  architecture: "modular monolith with bounded contexts";
  environment: "development" | "test" | "staging" | "production";
}

@route("/v1/health")
op getHealth(): HealthResponse;

@route("/v1/meta")
op getMeta(): MetaResponse;
