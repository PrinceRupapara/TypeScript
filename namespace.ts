export namespace UserNameSpace {
    export class UserAuth {
        login() {
            console.log("login Successfully");
        }
    }

    export function getList() {
        console.log("List of User..." , x);
    }
    const x = "www.go0gle.com";
}

export namespace AdminNameSpace {
    export class UserAuth {
        login() {
            console.log("login Successfully");
        }
    }

    export function getList() {
        console.log("List of User");
    }
}

var u = new UserNameSpace.UserAuth();
u.login();
UserNameSpace.getList();

var a = new  AdminNameSpace.UserAuth();
a.login();
AdminNameSpace.getList();






