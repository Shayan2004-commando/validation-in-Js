
    var seconds = 0;
    setInterval(function(){
        seconds = seconds + 1;
        document.getElementById("timer").innerHTML = "Time Elapsed: " + seconds + " seconds";
    }, 1000);

    function checkForm() {
        var name = document.getElementById("name").value;
        var guess = document.getElementById("guess").value;
        var ok =true;

        if(name == "") {
            document.getElementById("msg-name").innerHTML = "Please enter your name.";
            document.getElementById("msg-name").style.color = "red";
            ok = false;
        } else {
            document.getElementById("msg-name").innerHTML = "Nice Name!";
            document.getElementById("msg-name").style.color = "green";
        }
        if(guess == "") {
            document.getElementById("msg-guess").innerHTML = "Please enter your guess.";
            document.getElementById("msg-guess").style.color = "red";
            ok = false;
        } else if(guess < 1 || guess > 10) {
            document.getElementById("msg-guess").innerHTML = "Please enter a number between 1 and 10.";
            document.getElementById("msg-guess").style.color = "red";
            ok = false;
        } else {
            document.getElementById("msg-guess").innerHTML = "Good Guess!";
            document.getElementById("msg-guess").style.color = "green";
        }
        if (ok == true) {
            var luckyNumber = Math.floor(Math.random() * 10) + 1;
            if(guess == luckyNumber) {
                document.getElementById("result").innerHTML = "Congratulations " + name + "! You guessed the lucky number " + luckyNumber + " and won!";
                document.getElementById("result").style.color = "green";
            } else {
                document.getElementById("result").innerHTML = "Sorry,You were so close " + name + ", you guessed " + guess + ". The lucky number was " + luckyNumber + ". Better luck next time!";
                document.getElementById("result").style.color = "red";
                document.getElementById("result").style.color = "navy";
            } 
          }
        }