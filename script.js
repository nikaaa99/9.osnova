function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function task1() {
    await wait(1000);
    console.log("Задача 1 выполнена");
}

async function task2() {
    await wait(1000);
    console.log("Задача 2 выполнена");
}

async function task3() {
    await wait(1000);
    console.log("Задача 3 выполнена");
}

async function runTasks() {
    await task1();
    await task2();
    await task3();

    console.log("Все задачи выполнены");
}

runTasks();


async function getPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        const posts = await response.json();

        posts.forEach(post=> {
            console.log(post.title);
        });

    } catch (error) {
        console.log("Ошибка:", error);
    }
}

getPosts();


async function getCurrency() {
    try {
        const response = await fetch(
            "https://proxy.cors.dev/https://belarusbank.by/api/kursExchange"
        );

        const data = await response.json();

        let currencyList = document.getElementById("currencyList");

        let cities = {};

        data.forEach(item => {
            let city = item.name || "Другие подразделения";

            if (!cities[city]) {
                cities[city] = [];
            }

            cities[city].push(item);
        });

        currencyList.innerHTML = "";

        for (let city in cities) {
            let cityBlock = document.createElement("div");

            cityBlock.innerHTML = `<h2>${city}</h2>`;

            cities[city].forEach(item => {
                let branch = document.createElement("div");

                let address = [
                    item.street_type,
                    item.street,
                    item.home_number
                ].filter(Boolean).join(" ");

                let currencyHTML = "";

                Object.keys(item).forEach(key => {
                    if (
    key.endsWith("_in") &&
    key.split("_").length === 2
) {
                        let code = key.replace("_in", "");
                        let buy = item[key];
                        let sell = item[code + "_out"];

                        if (
                            sell !== undefined &&
                            buy !== null &&
                            sell !== null &&
                            buy !== "" &&
                            sell !== "" &&
                             Number(buy) !== 0 &&
                              Number(sell) !== 0
                        ) 
                        {
                            currencyHTML += `
                                <p>
                                    ${code}: покупка - ${buy},
                                    продажа - ${sell}
                                </p>
                            `;
                        }
                    }
                });

                branch.innerHTML = `
                    <h3>${item.filials_text || "Подразделение банка"}</h3>
                    <p>Адрес: ${address || "Не указан"}</p>
                    ${currencyHTML}
                `;

                cityBlock.appendChild(branch);
            });

            currencyList.appendChild(cityBlock);
        }

    } catch (error) {
        console.log("Ошибка получения курса валют:", error);

        document.getElementById("currencyList").textContent =
            "Не удалось загрузить курсы валют.";
    }
}

getCurrency();
