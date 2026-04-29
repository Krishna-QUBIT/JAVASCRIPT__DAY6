        function  test_Case1()
        {
            var username=document.getElementById('A').value 
            var password=document.getElementById('B').value
            var A=username.match(/[A-Z]{1}[a-z]*[_]{1}[0-9]{5}/g)
            var B=password.match(/[A-Z]{1}[_]{1}[0-9]{7}/g)
            if(username==""||username==null)
            {
                window.alert('User_Name is required')
                document.getElementById('AAA').innerHTML="***User_Name is required***"
                return false
            }
            else if(A==""||A==null)
            {
                window.alert(username+":In_Valid username")
                document.getElementById('AAA').innerHTML=username+":In_Valid user_name:-->Ex:Rahul_12345"
                return false
            }
            if(password==""||password==null)
            {
                window.alert('Password is required')
                document.getElementById('BBB').innerHTML="***Password is required***"
                return false
            }
            else if(B==""||B==null)
            {
                window.alert(password+":In_Valid password")
                document.getElementById('BBB').innerHTML=password+":In_Valid password:-->Ex:R_1234567"
                return false
            }

        


        }
    