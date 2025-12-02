import "./namespace";

var u = new UserNameSpace.UserAuth();
u.login();
UserNameSpace.getList();

var a = new  AdminNameSpace.UserAuth();
a.login();
AdminNameSpace.getList();

