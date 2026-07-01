/**
 * Datafile is a variable with data existente in the filestoread.json
 * This Ajax get the data to apresentation front-end
 * The method automatic `$(function(){})` get this datas.
 */

//variables data file json
var datafile = "";
var datasource = "";

angular.module("angularPhoneGuider", ["ngMessages"]);
angular.module("angularPhoneGuider").controller("angularPhoneCtrl", function($scope, uppercaseFilter, $http) {

    $scope.app = "Angular Phone List";

    $scope.title = "Include values and mount your phone list";

    $http.get('src/config/filetoread.json')
        .success(function(data) {
            var data_ = JSON.stringify(data);
            datafile = JSON.parse(data_);
            viewsDataFile(datafile);
        });

    function viewsDataFile(datafile) {
        $scope.locations = datafile;
    }

    $http.get('src/config/statetoread.json')
        .success(function(data) {
            var data_ = JSON.stringify(data);
            datasource = JSON.parse(data_);
            viewsDataSource(datasource);
        });

    function viewsDataSource(datasource) {
        $scope.states = datasource;
    }



    $scope.adicionarlocation = function(location) {
        const _id_ = ($scope.locations.length) + 1;
        $scope.location.id = _id_;
        const _idState_ = ($scope.location.state.id);
        $scope.location.state = _idState_;
        $scope.locations.push(angular.copy(location));
        delete $scope.location;
        $scope.locationForm.$setPristine();
    };

    $scope.apagarlocations = function(locations) {
        $scope.locations = locations.filter(function(location) {
            if (!location.select) return location;
        });
    };

    $scope.islocationSelect = function(locations) {
        if (locations != undefined) {
            return locations.some(function(location) {
                return location.select;
            });
        }
    };

    $scope.orderFrom = function(input) {
        $scope.requestFromOrder = input;
        $scope.directFromOrder = !$scope.directFromOrder;
    };
});