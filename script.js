
//    mobile menu toggle  

  const btn = document.getElementById('menu-btn');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });







const loadLessons = () =>{
    fetch('https://openapi.programming-hero.com/api/plants')
    .then(res => res.json())
    .then(json => displaylessons(json.data));
};
 
 const displaylessons =  (lessons) =>{
    const loadLessons = document.getElementById('load-lessons');
    loadLessons.innerHTML = '';
    
    for (let lesson of lessons){
      console.log(lesson);
      
      const btnDiv = document.createElement('div');
          btnDiv.innerHTML = `

                       <div class="p-3 border rounded mb-2">
               <h3>${lesson.plantName}</h3>
               <p>ক্যাটাগরি: ${lesson.category ? lesson.category : "কোনো ক্যাটাগরি নেই"}</p>
           </div>
          
          `;
               loadLessons.append(btnDiv);
          


    }



 };
loadLessons();