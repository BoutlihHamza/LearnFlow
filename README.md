# LearnFlow

LearnFlow is an online learning platform with a React frontend and an ASP.NET Core API. It brings course discovery and learning workflows together with account management, payments, and certificates.

## What the platform includes

- Course catalog, categories, and course content organized into sections and videos
- Learner and trainer accounts, with ASP.NET Core Identity authentication
- Course enrollment and learning progress
- Shopping cart and Stripe payment integration
- Course evaluations and certificates

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite 6, React Router |
| Backend | ASP.NET Core 8, C# |
| Data | Entity Framework Core 8, SQL Server |
| Identity and payments | ASP.NET Core Identity, Stripe |

## Repository layout

```text
LearnFlow/
|-- OnlineTraining.Api/   ASP.NET Core API, data models, migrations, and services
|-- OnlineTraining.Web/   React frontend and Vite configuration
|-- OnlineTraining.sln    Visual Studio solution
`-- README.md
```

## Prerequisites

- .NET 8 SDK
- Node.js and npm
- SQL Server (local or remote)
- Stripe account and API keys if you want to test payments

## Run locally

Run commands below from the repository root in PowerShell unless noted otherwise.

### 1. Configure the database

Create or select a SQL Server database and store its connection string in .NET User Secrets:

```powershell
dotnet user-secrets set "ConnectionStrings:ApplicationDbContextConnection" "<your SQL Server connection string>" --project .\OnlineTraining.Api\OnlineTraining.Api.csproj
```

Apply the Entity Framework migrations:

```powershell
dotnet ef database update --project .\OnlineTraining.Api\OnlineTraining.Api.csproj
```

If `dotnet ef` is not available, install the Entity Framework Core command-line tool compatible with EF Core 8.

### 2. Configure Stripe (optional)

The API reads its private Stripe key from configuration. For local development, store it in User Secrets rather than in a committed settings file:

```powershell
dotnet user-secrets set "Stripe:private_key" "<your Stripe secret key>" --project .\OnlineTraining.Api\OnlineTraining.Api.csproj
```

The frontend also needs a Stripe publishable key for checkout. Use your own publishable key in the frontend configuration. Never put a Stripe private key in frontend code or commit it to the repository.

### 3. Install frontend dependencies

```powershell
Push-Location .\OnlineTraining.Web
npm ci
Pop-Location
```

### 4. Start the application

```powershell
dotnet run --project .\OnlineTraining.Api\OnlineTraining.Api.csproj
```

The API's development launch profile is configured for `http://localhost:5284`. Swagger is available at [http://localhost:5284/swagger](http://localhost:5284/swagger). The ASP.NET Core SPA proxy is configured to launch the Vite frontend at [https://localhost:56468](https://localhost:56468).

Vite uses a local HTTPS development certificate. If the browser does not trust it, run `dotnet dev-certs https --trust` and follow the operating-system prompt.

To run Vite manually instead, open a separate terminal, change to `OnlineTraining.Web`, and run:

```powershell
npm run dev
```

## Build

Build the API:

```powershell
dotnet build .\OnlineTraining.Api\OnlineTraining.Api.csproj
```

Build the frontend:

```powershell
Push-Location .\OnlineTraining.Web
npm run build
Pop-Location
```

## Development demo data

The API includes a development-only demo-data seeder. After configuring the database and applying migrations, run:

```powershell
dotnet run --project .\OnlineTraining.Api\OnlineTraining.Api.csproj -- --seed-demo-data
```

The seeder refuses to run outside the Development environment.

## Configuration and security

- Keep database credentials and Stripe private keys in .NET User Secrets for local development.
- Use your deployment platform's secret-management facility for production configuration.
- The Stripe publishable key is intended for frontend use; the private key is not.
- Do not commit credentials, local environment overrides, uploaded files, or generated certificates.

