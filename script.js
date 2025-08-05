const firebaseConfig = 
    {
        apiKey: "AIzaSyAbu2oZ-UgqDtkS-t4T4b_YpocVEwgeB_8",
        authDomain: "login-c442a.firebaseapp.com",
        projectId: "login-c442a",
        storageBucket: "login-c442a.appspot.com",
        messagingSenderId: "326905550636",
        appId: "1:326905550636:web:ebdcbf56558b693539be89"
    };
     firebase.initializeApp(firebaseConfig);

function store()
        {
            name=document.getElementById("txtName").value
            username=document.getElementById("txtUsername").value
            password=document.getElementById("txtPass").value
            var obj={
                Name:name,
                Username:username,
                Password:password,
            }
            firebase.database().ref("record/"+username).set(obj)
            document.getElementById("msg").innerHTML="Register Sucessfully"
            clean()
        }


function matchA()
        {
                username=document.getElementById("txtUsername").value
                password=document.getElementById("txtPass").value
                
                firebase.database().ref("record/").once("value",function(AllRecord){
                    AllRecord.forEach(function(snapshot){
                                    if(snapshot.val().Username==username && snapshot.val().Password==password)
                                    {
                                        window.location.href="admin.html?id="+username
                                    }
                                })
                })
                clean()
        }
        
function match()
    {
            username=document.getElementById("txtUsername").value
            password=document.getElementById("txtPass").value
            
            firebase.database().ref("record/").once("value",function(AllRecord){
                AllRecord.forEach(function(snapshot){
                                if(snapshot.val().Username==username && snapshot.val().Password==password)
                                {
                                    window.location.href="welcome.html?id="+username
                                }
                            })
            })
            clean()
    }
function clean() 
        {
            document.getElementById("txtName").value = "";
            document.getElementById("txtUsername").value = "";
            document.getElementById("txtPass").value = "";
        }
 