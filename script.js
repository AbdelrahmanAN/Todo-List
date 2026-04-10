let inputText = document.querySelector('.addFeild');
let addBtn = document.querySelector('.addBtn');
let list = document.querySelector('.List');

addBtn.addEventListener('click', () => {

    if(inputText.value === ''){

        alert("You Must Write Something!");
    }
    else{

        let li = document.createElement("li");
        li.innerHTML = inputText.value;
        list.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        inputText.value = "";
    }
    saveData();
});

list.addEventListener('click', (e) => {

    if(e.target.tagName ===  "LI") {

        e.target.classList.toggle("checked");
        saveData();
    }

    else if(e.target.tagName === "SPAN") {

        e.target.parentElement.remove();
        saveData();
    }
}, false)

function saveData() {

    localStorage.setItem("data", list.innerHTML);
}

function showdata() {

    list.innerHTML = localStorage.getItem("data") || "";
}

showdata();

// Notification management

function getRandomPendingTask() {

    const pendingTask = Array.from(list.querySelectorAll('li:not(.checked)'));

    if(pendingTask.length > 0) {

        const randomIndex = Math.floor(Math.random() * pendingTask.length);
        return pendingTask[randomIndex].textContent.replace("\u00d7", "").trim();
    }

    return null
}

function sendTaskReminder() {

    if(Notification.permission === 'granted') {

        const taskName = getRandomPendingTask();

        if(taskName) {

            new Notification("Task Reminder", {
                body: `Don't forget this task ${taskName}`,
            });
        }
    }

    const randomDelay = Math.floor(Math.random() * (40000 - 20000) + 20000);
    setTimeout(sendTaskReminder, randomDelay);
}

function manageNotification() {

    if(!("Notification" in window)) return;

    if(Notification.permission === "default") {

        Notification.requestPermission().then(permission => {

            if(permission === 'granted') {
                sendTaskReminder();
            }
        });
    } else if(Notification.permission === 'granted') {

        sendTaskReminder();
    }
}

manageNotification();