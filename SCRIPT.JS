let timer=document.getElementById('timer')
        let mainButton=document.getElementById('main-btn')
        let reset=document.getElementById('reset')
        let timeleft=1500;
        let isRunning=false;
        let intid=null;
        let work=true;
        function decreasingTime(){
            if (isRunning){
                clearInterval(intid)
                isRunning=false
                mainButton.textContent="Start Timer"
                return
            }
            isRunning=true
            
            mainButton.textContent="Pause Timer"
            console.log(timeleft)
            intid=setInterval(function(){
                timeleft-=1
                let minutes=Math.floor(timeleft/60)
                let seconds=timeleft%60
                let time=minutes.toString().padStart(2,'0')+":"+seconds.toString().padStart(2,'0')
                timer.innerHTML=time
                if (timeleft===0){
                   if (work){
                        timeleft=300;
                    console.log('study over')
                        work=false
                        document.getElementById('status').textContent='BREAK TIME'
                        document.getElementById('container').style.cssText = "background-color: #6a994e; border: 3px solid #6a994e;"
                    } 
                   else{
                        work=true
                        timeleft=1500;
                        document.getElementById('status').textContent='STUDY TIME'
                        document.getElementById('container').style.cssText = "background-color: #bc4749; border: 3px solid #bc4749;"
                   }
                }
            },1000)
        }
        mainButton.addEventListener('click',decreasingTime)
        function reseting(){
                clearInterval(intid)
                mainButton.innerText="Start Timer"
                timeleft=1500
                timer.textContent="25:00"
                isRunning=false
        }
        reset.addEventListener('click',reseting)
