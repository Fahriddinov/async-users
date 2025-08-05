const users = [
    {
      results: [
        {
          gender: "female",
          name: { title: "Ms", first: "Likera", last: "Novakivskiy" },
          location: {
            city: "Sosnivka", country: "Ukraine",
          },
          email: "likera.novakivskiy@example.com",
          phone: "(066) L40-2343",
          dob: { age: 67 },
          picture: { large: "https://randomuser.me/api/portraits/women/27.jpg" }
        },
        {
          gender: "male",
          name: { title: "Mr", first: "Oleh", last: "Shevchenko" },
          location: {
            city: "Lviv", country: "Ukraine",
          },
          email: "oleh.shevchenko@example.com",
          phone: "(093) 123-4567",
          dob: { age: 34 },
          picture: { large: "https://randomuser.me/api/portraits/men/41.jpg" }
        },
        {
          gender: "female",
          name: { title: "Mrs", first: "Alina", last: "Koval" },
          location: {
            city: "Ternopil", country: "Ukraine",
          },
          email: "alina.koval@example.com",
          phone: "(067) 321-9876",
          dob: { age: 39 },
          picture: { large: "https://randomuser.me/api/portraits/women/68.jpg" }
        }
      ]
    }
  ];
  
  let currentIndex = 0;
  const container = document.querySelector('.container');
  
  function renderUser(index) {
    const user = users[0].results[index];
    container.innerHTML = `
      <div class="card">
        <div class="div">
          <img class="avatar" src="${user.picture.large}" alt="avatar">
          <h2>${user.name.first} ${user.name.last}</h2>
          <hr>
          <div class="div1">
            <p>Phone: ${user.phone}</p>
            <p>Age: ${user.dob.age}</p>
            <p>Location: ${user.location.city}, ${user.location.country}</p>
            <p>Email: ${user.email}</p>
          </div>
        </div>
        <button id="changeUser">Change user</button>
      </div>
    `;
  
    // Повторно назначаем обработчик кнопке
    document.querySelector('#changeUser').addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % users[0].results.length;
      renderUser(currentIndex);
    });
  }
  
  // Сначала отрисовываем первого
  renderUser(currentIndex);
  