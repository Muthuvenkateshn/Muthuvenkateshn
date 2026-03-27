# CRM Desktop Application (.NET 8 + WPF + MVVM)

A local-first CRM desktop application for employee and client creation.

## Tech stack

- **Frontend:** WPF (XAML)
- **Architecture:** MVVM
- **Backend:** .NET 8
- **Database:** SQLite via Entity Framework Core

## Features

- Create and list Employees
- Create and list Clients
- Local SQLite storage (`crm-local.db`)

## Project structure

- `src/CRM.Desktop` – WPF app
  - `Models` – Entity models (`Employee`, `Client`)
  - `Data` – EF Core `DbContext`
  - `ViewModels` – MVVM view models
  - `Commands` – `RelayCommand`

## Run

```bash
dotnet restore CRMDesktopApp.sln
dotnet build CRMDesktopApp.sln
```

Then run the app from Visual Studio on Windows.
