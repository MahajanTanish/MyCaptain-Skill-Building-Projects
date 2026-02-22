var app = angular.module('taskApp', []);

app.factory('TaskService', function() {
    var tasks = [
        { title: 'Study AngularJS', description: 'Learn about directives and controllers', completed: false, editing: false },
        { title: 'Build Project', description: 'Complete the Task Manager assignment', completed: false, editing: false }
    ];

    return {
        getTasks: function() {
            return tasks;
        },
        addTask: function(title, description) {
            tasks.push({
                title: title,
                description: description,
                completed: false,
                editing: false
            });
        },
        deleteTask: function(index) {
            tasks.splice(index, 1);
        }
    };
});

app.controller('TaskController', function($scope, TaskService) {
    
    $scope.tasks = TaskService.getTasks();
    
    $scope.newTask = {};

    $scope.addTask = function() {
        if ($scope.newTask.title && $scope.newTask.description) {
            TaskService.addTask($scope.newTask.title, $scope.newTask.description);
            
            $scope.newTask = {};
        }
    };

    $scope.deleteTask = function(index) {
        TaskService.deleteTask(index);
    };

    $scope.editTask = function(task) {
       
        task.tempTitle = task.title;
        task.tempDesc = task.description;
        task.editing = true;
    };

    
    $scope.saveTask = function(task) {
        task.title = task.tempTitle;
        task.description = task.tempDesc;
        task.editing = false;
    };

    
    $scope.cancelEdit = function(task) {
        task.editing = false;
    };
});