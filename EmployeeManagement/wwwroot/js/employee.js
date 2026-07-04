$(document).ready(function () {

    loadEmployees();

    // Save Employee
    $("#btnSave").click(function () {

        var employee = {
            name: $("#name").val(),
            gender:$("#gender").val(),
            department: $("#department").val(),
            salary: Number($("#salary").val())
        };

        $.ajax({
            url: "/api/EmployeesApi",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(employee),

            success: function () {

                alert("Employee Added Successfully.");

                loadEmployees();

                clearForm();
            },

            error: function (xhr) {

                alert(xhr.responseText);

            }
        });

    });

    // Update Employee
    $("#btnUpdate").click(function () {

        var employee = {

            id: Number($("#employeeId").val()),
            name: $("#name").val(),
            gender: $("#gender").val(),
            department: $("#department").val(),
            salary: Number($("#salary").val())

        };

        $.ajax({

            url: "/api/EmployeesApi/" + employee.id,

            type: "PUT",

            contentType: "application/json",

            data: JSON.stringify(employee),

            success: function () {

                alert("Employee Updated Successfully.");

                clearForm();

                loadEmployees();

            },

            error: function (xhr) {

                alert(xhr.responseText);

            }

        });

    });

});


// Load Employees
function loadEmployees() {

    $.ajax({

        url: "/api/EmployeesApi",

        type: "GET",

        success: function (data) {

            let rows = "";

            $.each(data, function (index, employee) {

                rows += `
                <tr>

                    <td>${employee.id}</td>

                    <td>${employee.name}</td>

                    <td>${employee.gender}</td>

                    <td>${employee.department}</td>

                    <td>${employee.salary}</td>

                    <td>

                        <button onclick="editEmployee(${employee.id})">

                            Edit

                        </button>

                    </td>

                    <td>

                        <button onclick="deleteEmployee(${employee.id})">

                            Delete

                        </button>

                    </td>

                </tr>
                `;

            });

            $("#employeeTable").html(rows);

        },

        error: function () {

            alert("Unable to load employees.");

        }

    });

}


// Edit Employee
function editEmployee(id) {

    $.ajax({

        url: "/api/EmployeesApi/" + id,

        type: "GET",

        success: function (employee) {

            $("#employeeId").val(employee.id);

            $("#name").val(employee.name);

            $("#gender").val(employee.gender);

            $("#department").val(employee.department);

            $("#salary").val(employee.salary);

            $("#btnSave").hide();

            $("#btnUpdate").show();

        },

        error: function () {

            alert("Unable to load employee.");

        }

    });

}


// Delete Employee
function deleteEmployee(id) {

    if (!confirm("Are you sure you want to delete this employee?"))
        return;

    $.ajax({

        url: "/api/EmployeesApi/" + id,

        type: "DELETE",

        success: function () {

            alert("Employee Deleted Successfully.");

            loadEmployees();

        },

        error: function () {

            alert("Delete Failed.");

        }

    });

}


// Clear Form
function clearForm() {

    $("#employeeId").val("");

    $("#name").val("");

    $("#gender").val("");

    $("#department").val("");

    $("#salary").val("");

    $("#btnSave").show();

    $("#btnUpdate").hide();

}