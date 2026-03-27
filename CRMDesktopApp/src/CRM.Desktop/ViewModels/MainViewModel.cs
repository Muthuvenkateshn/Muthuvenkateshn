using System.Collections.ObjectModel;
using CRM.Desktop.Commands;
using CRM.Desktop.Data;
using CRM.Desktop.Models;

namespace CRM.Desktop.ViewModels;

public class MainViewModel : ObservableObject
{
    private string _employeeName = string.Empty;
    private string _employeeEmail = string.Empty;
    private string _employeeRole = string.Empty;

    private string _clientCompanyName = string.Empty;
    private string _clientContactName = string.Empty;
    private string _clientContactEmail = string.Empty;
    private string _clientNotes = string.Empty;

    public ObservableCollection<Employee> Employees { get; } = new();
    public ObservableCollection<Client> Clients { get; } = new();

    public RelayCommand AddEmployeeCommand { get; }
    public RelayCommand AddClientCommand { get; }

    public MainViewModel()
    {
        AddEmployeeCommand = new RelayCommand(AddEmployee, CanAddEmployee);
        AddClientCommand = new RelayCommand(AddClient, CanAddClient);

        LoadData();
    }

    public string EmployeeName
    {
        get => _employeeName;
        set
        {
            if (SetProperty(ref _employeeName, value))
            {
                AddEmployeeCommand.RaiseCanExecuteChanged();
            }
        }
    }

    public string EmployeeEmail
    {
        get => _employeeEmail;
        set
        {
            if (SetProperty(ref _employeeEmail, value))
            {
                AddEmployeeCommand.RaiseCanExecuteChanged();
            }
        }
    }

    public string EmployeeRole
    {
        get => _employeeRole;
        set => SetProperty(ref _employeeRole, value);
    }

    public string ClientCompanyName
    {
        get => _clientCompanyName;
        set
        {
            if (SetProperty(ref _clientCompanyName, value))
            {
                AddClientCommand.RaiseCanExecuteChanged();
            }
        }
    }

    public string ClientContactName
    {
        get => _clientContactName;
        set
        {
            if (SetProperty(ref _clientContactName, value))
            {
                AddClientCommand.RaiseCanExecuteChanged();
            }
        }
    }

    public string ClientContactEmail
    {
        get => _clientContactEmail;
        set
        {
            if (SetProperty(ref _clientContactEmail, value))
            {
                AddClientCommand.RaiseCanExecuteChanged();
            }
        }
    }

    public string ClientNotes
    {
        get => _clientNotes;
        set => SetProperty(ref _clientNotes, value);
    }

    private void LoadData()
    {
        using var db = new AppDbContext();

        Employees.Clear();
        foreach (var employee in db.Employees.OrderBy(e => e.Name))
        {
            Employees.Add(employee);
        }

        Clients.Clear();
        foreach (var client in db.Clients.OrderBy(c => c.CompanyName))
        {
            Clients.Add(client);
        }
    }

    private bool CanAddEmployee() =>
        !string.IsNullOrWhiteSpace(EmployeeName) &&
        !string.IsNullOrWhiteSpace(EmployeeEmail);

    private bool CanAddClient() =>
        !string.IsNullOrWhiteSpace(ClientCompanyName) &&
        !string.IsNullOrWhiteSpace(ClientContactName) &&
        !string.IsNullOrWhiteSpace(ClientContactEmail);

    private void AddEmployee()
    {
        var employee = new Employee
        {
            Name = EmployeeName.Trim(),
            Email = EmployeeEmail.Trim(),
            Role = EmployeeRole.Trim()
        };

        using var db = new AppDbContext();
        db.Employees.Add(employee);
        db.SaveChanges();

        Employees.Add(employee);

        EmployeeName = string.Empty;
        EmployeeEmail = string.Empty;
        EmployeeRole = string.Empty;
    }

    private void AddClient()
    {
        var client = new Client
        {
            CompanyName = ClientCompanyName.Trim(),
            ContactName = ClientContactName.Trim(),
            ContactEmail = ClientContactEmail.Trim(),
            Notes = ClientNotes.Trim()
        };

        using var db = new AppDbContext();
        db.Clients.Add(client);
        db.SaveChanges();

        Clients.Add(client);

        ClientCompanyName = string.Empty;
        ClientContactName = string.Empty;
        ClientContactEmail = string.Empty;
        ClientNotes = string.Empty;
    }
}
