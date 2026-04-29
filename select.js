function Test_Case1() 
        {
            var select1=document.getElementById('A')
            var select2=document.getElementById('B')
            var select3=document.getElementById('C')
            if(select1.selectedIndex=="")
            {
                window.alert("City is required")
                document.getElementById("AAA").innerHTML="*** CITY IS REQUIRED  ***"
                return false
            }
            else if(select2.selectedIndex=="")
            {
                window.alert("State is required")
                document.getElementById("AAA").innerHTML="*** STATE IS REQUIRED  ***"
                return false
            }
            else if(select3.selectedIndex=="")
            {
                window.alert("Country is required")
                document.getElementById("AAA").innerHTML="*** COUNTRY IS REQUIRED  ***"
                return false
            }
        }
