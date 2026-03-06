// получаем блок на странице, куда будем выводить результат запросов
const resultDiv = document.getElementById("result");


// функция для получения всех постов
async function getAllPosts() {

    // пишем сообщение пока данные загружаются
    resultDiv.innerHTML = "Загрузка постов...";

    try {

        // отправляем GET запрос к API
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        // переводим ответ сервера в JSON
        const posts = await response.json();

        let html = "";

        // выводим первые 10 постов
        for (let i = 0; i < 10; i++) {

            html += `
            <div>
                <h3>${posts[i].title}</h3>
                <p>${posts[i].body}</p>
                <hr>
            </div>
            `;
        }

        // выводим результат на страницу
        resultDiv.innerHTML = html;

    } catch (error) {

        // если произошла ошибка
        resultDiv.innerHTML = "Ошибка: " + error;

        console.error(error);
    }
}


// функция для получения одного поста
async function getPost5() {

    resultDiv.innerHTML = "Загрузка поста...";

    try {

        // GET запрос для получения поста №5
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/5");

        const post = await response.json();

        // выводим пост на страницу
        resultDiv.innerHTML = `
        <div>
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        </div>
        `;

    } catch (error) {

        resultDiv.innerHTML = "Ошибка: " + error;

        console.error(error);
    }
}


// функция создания нового поста
async function createPost() {

    // получаем значения из полей формы
    const title = document.getElementById("title").value;
    const body = document.getElementById("body").value;

    resultDiv.innerHTML = "Отправка POST запроса...";

    try {

        // отправляем POST запрос на сервер
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            // отправляем данные в формате JSON
            body: JSON.stringify({
                title: title,
                body: body,
                userId: 1
            })
        });

        const data = await response.json();

        // выводим результат создания поста
        resultDiv.innerHTML = `
        <div>
            <h3>Пост создан</h3>
            <p>ID: ${data.id}</p>
            <p>${data.title}</p>
        </div>
        `;

    } catch (error) {

        resultDiv.innerHTML = "Ошибка: " + error;

        console.error(error);
    }
}