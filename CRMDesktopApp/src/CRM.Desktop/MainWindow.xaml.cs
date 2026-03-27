using System.Windows;
using CRM.Desktop.ViewModels;

namespace CRM.Desktop;

public partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
        DataContext = new MainViewModel();
    }
}
