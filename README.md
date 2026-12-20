# Travel Agency Platform foundation

This repository contains the initial Angular 21 and ASP.NET Core 10 modular monolith foundation. No database is created or updated automatically.

## Prerequisites

- Node.js 24 and npm 11
- .NET SDK 10
- PostgreSQL 18 for persistence work; the API health endpoint does not require a database connection

## Local development ports

- API: `http://localhost:5080` using the `http` launch profile
- Angular: `http://localhost:4200` using Angular's default development server port
- The Angular development proxy forwards `/api` requests to the API at port `5080`

## Start the backend

From the repository root:

```powershell
dotnet run --project backend/src/TravelAgency.Api/TravelAgency.Api.csproj --launch-profile http
```

The API health endpoint is `http://localhost:5080/api/health`. OpenAPI JSON is available at `http://localhost:5080/openapi/v1.json` in Development.

## Start the frontend

In a second terminal:

```powershell
Set-Location frontend/travel-agency-web
npm start
```

## PostgreSQL local configuration

The API reads `ConnectionStrings:TravelAgency` through .NET configuration. Store local credentials in .NET user secrets, not in source-controlled JSON or environment example files. These commands initialize the user-secrets store and show the setting name without including a credential:

```powershell
dotnet user-secrets init --project backend/src/TravelAgency.Api/TravelAgency.Api.csproj
dotnet user-secrets set "ConnectionStrings:TravelAgency" "<your local PostgreSQL connection string>" --project backend/src/TravelAgency.Api/TravelAgency.Api.csproj
```

The example at `backend/src/TravelAgency.Api/appsettings.Development.json.example` contains only local host, port, and database-name placeholders. Verify the local database and ownership before using database tooling. No PostgreSQL connection or migration is performed by the foundation startup or health endpoint.

## Health endpoint

`GET /api/health` checks API liveness only. It returns the API process status and does not check PostgreSQL readiness or connectivity.

## Build and test

From the repository root:

```powershell
dotnet build backend/TravelAgency.sln
dotnet test backend/TravelAgency.sln
Set-Location frontend/travel-agency-web
npm run build
npm test -- --watch=false
```

The API and frontend do not connect to or modify PostgreSQL during these build and test commands.
