fetch('./Script/executiveApi.json')
  .then(res => res.json())
  .then(data => members(data))
  .catch(error => console.log(error));

const executivemember = document.getElementById("executiveId");

const members = (data) => {
  data.forEach(member => {
    const div = document.createElement("div");
    div.innerHTML = `
          <div class="relative py-8 rounded-xl text-center hover:scale-[1.01] shadow hover:shadow-md duration-200 border border-gray-200">
                          <img class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] rounded-full border-2 border-gray-300 shadow-lg p-1" src=${member.image} alt="">
                          <h1 class="mt-8 text-xl mb-1 font-semibold">${member.name}</h1>
                          <h3 class="text-md mb-5 text-gray-400">${member.position}</h3>
                            <div class="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 mt-5 px-6 py-3 rounded-full bg-slate-100 shadow-2xl">
                            <a href=${member.facebook} target="_blank"><i class="fa-brands fa-facebook-f  hover:scale-[1.05] px-3 py-2 rounded-full hover:bg-slate-200 duration-200 text-blue-500 text-xl"></i></a>
                            <a href=${member.linkedin} target="_blank"><i class="fa-brands fa-linkedin-in hover:scale-[1.05] px-3 py-2 rounded-full hover:bg-slate-200 duration-200 text-xl text-blue-500"></i></a>
                              <a href="mailto:${member.Email}" target="_blank">
                              <i class="fa-solid fa-envelope text-xl text-blue-500 hover:scale-[1.05] px-3 py-2 rounded-full hover:bg-slate-200 duration-200"></i>
                            </a>
                        </div>
                      </div>
    `;
    executivemember.appendChild(div);
  });
};