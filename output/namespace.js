"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var UserNameSpace;
(function (UserNameSpace) {
    class UserAuth {
        login() {
            console.log("login Successfully");
        }
    }
    UserNameSpace.UserAuth = UserAuth;
    function getList() {
        console.log("List of User...", x);
    }
    UserNameSpace.getList = getList;
    const x = "www.go0gle.com";
})(UserNameSpace || (UserNameSpace = {}));
var AdminNameSpace;
(function (AdminNameSpace) {
    class UserAuth {
        login() {
            console.log("login Successfully");
        }
    }
    AdminNameSpace.UserAuth = UserAuth;
    function getList() {
        console.log("List of User");
    }
    AdminNameSpace.getList = getList;
})(AdminNameSpace || (AdminNameSpace = {}));
var u = new UserNameSpace.UserAuth();
u.login();
UserNameSpace.getList();
var a = new AdminNameSpace.UserAuth();
a.login();
AdminNameSpace.getList();
//# sourceMappingURL=namespace.js.map