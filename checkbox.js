        function Test_Case1() 
        {
            var mygender=document.getElementsByName("language")
            if(mygender[0].checked==false && mygender[1].checked==false && mygender[2].checked==false)
            {
                window.alert("Dear Customer please select atleast one language")
                document.getElementById("QQQ").innerHTML="*** Select at least one language ***"
                return false
            }
        }