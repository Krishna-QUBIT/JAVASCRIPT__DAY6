      let isBulbOn = false;

        function toggleBulb() {
            const bulb = document.getElementById("bulb");
            const status = document.getElementById("bulbStatus");

            if (isBulbOn) {
                bulb.src = "https://www.w3schools.com/js/pic_bulboff.gif";
                status.textContent = "Bulb is OFF";
                isBulbOn = false;
            } else {
                bulb.src = "https://www.w3schools.com/js/pic_bulbon.gif";
                status.textContent = "Bulb is ON";
                isBulbOn = true;
            }
        }